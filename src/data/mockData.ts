import { Product, Workshop, Artist, CommunityCreation, JournalArticle } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'The Sweetheart Tunnel Mug',
    slug: 'the-sweetheart-tunnel-mug',
    tagline: 'Concentric 3D clay hearts sculpted by hand for maximum romance.',
    description: 'Inspired by retro cartoon heart tunnels, this handmade stoneware mug features raised 3D pink, magenta, and peach clay hearts layered onto a glossy white ceramic cylinder. Each heart is hand-pinched, attached with clay slip, and fired twice for durability.',
    price: 1650,
    originalPrice: 1950,
    category: 'mugs',
    collection: '3D Squiggle Mugs',
    images: [
      'https://images.openai.com/static-rsc-4/Su4ij7KbBh7qbbk3uenRVmEYjoTOyL1O7qHrbOPNVLlwglJw3oa0XkUnKKrWA98fGEd0377e0J3W7EVEYc_8-4uoXSuVlbraNLMjz4O9MoX19aYRNBAeWboa5o3ibr4-BilbF0Az7kkeCMhMohpFok6l0Z61atnD1-s59UE67tAIYCXGCNvQzK9x2OBVpHdX?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/0Qu7UT_XSZztTtAPD0jDb-wIVio1mcW1HleJiksV0biKXRJH4vb9JEbSKKAO5P-jshP3MCcDv6x6q-wSEnu2jp0acQyQSXxoiari8BkVRA7aP5EaRLlZA5NJg6VPmTf8Z1ZAC2xSLz9YBMrpLK1txSMYtadtEGapnQw3g5T3pgu_WdqdlUZ_7Y1b-1j9hZPq?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/Su4ij7KbBh7qbbk3uenRVmEYjoTOyL1O7qHrbOPNVLlwglJw3oa0XkUnKKrWA98fGEd0377e0J3W7EVEYc_8-4uoXSuVlbraNLMjz4O9MoX19aYRNBAeWboa5o3ibr4-BilbF0Az7kkeCMhMohpFok6l0Z61atnD1-s59UE67tAIYCXGCNvQzK9x2OBVpHdX?purpose=fullsize',
    material: 'High-fire stoneware with 3D sculpted clay relief & glossy glaze',
    dimensions: '9.5cm height x 8.5cm diameter',
    capacity: 'Approx. 350 ml',
    careInstructions: 'Microwave & dishwasher safe. Hand washing recommended to preserve 3D clay textures.',
    stock: 8,
    isNew: true,
    isFeatured: true,
    rating: 5.0,
    reviewsCount: 48,
    badge: 'STUDIO FAVOURITE',
    color: '#FA7B93',
    moodTag: 'Sweet'
  },
  {
    id: 'prod-2',
    name: 'The Matcha Bow Teacup & Ribbon Saucer',
    slug: 'matcha-bow-teacup-ribbon-saucer',
    tagline: 'A sculptural sage green teacup resting on a giant sculpted ceramic bow.',
    description: 'The definition of ceremony meets play. This soothing matcha-toned ceramic teacup features a comfortable curved handle and sits atop a handcrafted, oversized sculpted ribbon bow tray that doubles as a snack and cookie plate.',
    price: 2450,
    originalPrice: 2800,
    category: 'mugs',
    collection: 'Sculptural Teacup Sets',
    images: [
      'https://images.openai.com/static-rsc-4/ldvy9VJrLFBkPlnYoaGchbCMgCfgGIdQ19_g4jZH_mDruzKWgV6omhCS7cEU7ePdqHcDwKa6u-zDPNHxLjrSjSrbmXinklgCwNKkOyo1TvtLopRongVZGwT39VxHWuib0eZC7SoF1ANU1cmqkR0fUzfoAZJxsMCn25FIfM3Jxkg-hibDTcxxJorFn-iSh93K?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/HZmQ4esHyQfLbugZsaZzkpDKRxprlNiBBpyHkKIGi4e56agEYXFgl7a-40I5bgOVUqZx8sw5tfBlesZNOk0S7nMh8lm8QteZY7FCiDLwjsXz1COMNXdVWxogRgHvk0Jyahz4f7TPGsg5foyltNEYK_3K-xl76B1e1DY7Q0mTWFODZeQ7N1NMrE8gDw41trkZ?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/ldvy9VJrLFBkPlnYoaGchbCMgCfgGIdQ19_g4jZH_mDruzKWgV6omhCS7cEU7ePdqHcDwKa6u-zDPNHxLjrSjSrbmXinklgCwNKkOyo1TvtLopRongVZGwT39VxHWuib0eZC7SoF1ANU1cmqkR0fUzfoAZJxsMCn25FIfM3Jxkg-hibDTcxxJorFn-iSh93K?purpose=fullsize',
    material: 'Stoneware with glossy matcha dip & food-safe seal',
    dimensions: 'Cup: 7cm x 8cm; Bow Tray: 22cm x 15cm',
    capacity: 'Approx. 240 ml',
    careInstructions: 'Dishwasher safe. Gentle hand-wash for bow edges.',
    stock: 5,
    isNew: true,
    isFeatured: true,
    rating: 5.0,
    reviewsCount: 34,
    badge: 'VIRAL HIT',
    color: '#7BC88F',
    moodTag: 'Dreamy'
  },
  {
    id: 'prod-3',
    name: 'The 3D Daisy Meadow Vase',
    slug: 'the-3d-daisy-meadow-vase',
    tagline: 'Tall white ceramic vase bursting with tactile 3D pastel clay blossoms.',
    description: 'Adorned with hand-modeled 3D daisy petals in lavender, sunshine peach, pastel orange, and mint green. Every blossom is individually rolled and adhered to the ceramic body before receiving two rounds in the kiln.',
    price: 2850,
    originalPrice: 3200,
    category: 'vases',
    collection: '3D Floral & Donut Vases',
    images: [
      'https://images.openai.com/static-rsc-4/rmFpdz814gLMJkBiAFouU9rLCFBHEownCN4UpVG_NnKtKGyEKwKZVt4By0BvtMuXsLSN6wMpO3D9XrMTaY8OB-U2aVebuii42yiih-CPebBxnjvR0rWULBcCGMPMtyRd3s8cDIfYsxxseV-YWl1ivBb3O3Wuo1qy7glzAZTQLaf0uPjO7VRva-yp9uRVksQS?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/5YYuq4upBHv4jj16sofSaZKpWuW5BdnVzbXAZCWA97k8pLCAR5bxJez1JoHlRMceelMv4zsEE06hDizuAwtr1t_S30S3UzeykvYCeFfEXBVLbokv7hDdYzjUwVoGQ5tvW7EuHG2WajG60-Wc4YUAMgK7QT44CsIt7VW31CQB005GqSinLHpPvD4L5l3L1n0z?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/rmFpdz814gLMJkBiAFouU9rLCFBHEownCN4UpVG_NnKtKGyEKwKZVt4By0BvtMuXsLSN6wMpO3D9XrMTaY8OB-U2aVebuii42yiih-CPebBxnjvR0rWULBcCGMPMtyRd3s8cDIfYsxxseV-YWl1ivBb3O3Wuo1qy7glzAZTQLaf0uPjO7VRva-yp9uRVksQS?purpose=fullsize',
    material: 'High-fire ceramic with raised 3D polymer & stoneware petals',
    dimensions: '22cm height x 11cm diameter',
    careInstructions: 'Water-tight interior for fresh floral bouquets. Dust with soft damp cloth.',
    stock: 4,
    isFeatured: true,
    rating: 4.9,
    reviewsCount: 29,
    badge: 'LIMITED',
    color: '#F9D342',
    moodTag: 'Sunny'
  },
  {
    id: 'prod-4',
    name: 'The Pastel Rainbow Arch Catchall',
    slug: 'pastel-rainbow-arch-catchall',
    tagline: 'Multi-banded pastel arched ceramic tray for jewelry, keys, and desk treasures.',
    description: 'Sculpted with layered arch ribs in butter yellow, pastel sky blue, lilac, and mint. Perfect for displaying rings, hair clips, crystals, sunglasses, or your daily essentials with cheerful organization.',
    price: 990,
    originalPrice: 1200,
    category: 'oddities',
    collection: 'Catchalls & Trinkets',
    images: [
      'https://images.openai.com/static-rsc-4/8yxnfjGxBXYCWVbnKUh6oN2IoMOUjAPqzYfJe_xo9SWcVhE528Gp1rGZfkhHG7XzU330FMmeO9SBvwdZQRT5c7-x7hNZZ-fsmmtThU-drVS_-JxuOjx95xAXcL9QreHZusWtsrIqh_p82tAOXidUpD3GqD7WOuRmLDN7YEfer0xafZj6bp9VAlxoP45HYr4M?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/LOR0_uiW7FxlNYl0PStrYh60-J_YYwrzGTsplf_ji9zlGzoLt_OTf_OJMWFmz1X3Lhfn8mw5XZLZOIxjEDg74dudWk98xeKwS9-FJg0tTw5fhjM3NPZ9nDd-UANv0SyE5VD-3BhfdlFuGPlHs4xjL3idnhjpOUzClWDLR0mcj2f6vnFsR2weAWyF04iHe3_r?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/8yxnfjGxBXYCWVbnKUh6oN2IoMOUjAPqzYfJe_xo9SWcVhE528Gp1rGZfkhHG7XzU330FMmeO9SBvwdZQRT5c7-x7hNZZ-fsmmtThU-drVS_-JxuOjx95xAXcL9QreHZusWtsrIqh_p82tAOXidUpD3GqD7WOuRmLDN7YEfer0xafZj6bp9VAlxoP45HYr4M?purpose=fullsize',
    material: 'Solid stoneware with matte satin pastel glaze',
    dimensions: '18cm length x 14cm width x 2cm height',
    careInstructions: 'Wipe clean with a damp cloth.',
    stock: 15,
    isNew: true,
    isFeatured: true,
    rating: 5.0,
    reviewsCount: 62,
    badge: 'BESTSELLER',
    color: '#FFB085',
    moodTag: 'Happy'
  },
  {
    id: 'prod-5',
    name: 'The Sweet Dreams Pillow Cup & Saucer',
    slug: 'sweet-dreams-pillow-cup-saucer',
    tagline: 'Bubblegum pink teacup with daisy thumb-rest on a quilted ceramic pillow.',
    description: 'Looks like a plush satin pillow, but it is 100% glossy ceramic stoneware. The cup features a delicate hand-sculpted pastel daisy thumb-rest that gives your hands a moment of tactile calm during morning tea.',
    price: 2350,
    category: 'mugs',
    collection: 'Sculptural Teacup Sets',
    images: [
      'https://images.openai.com/static-rsc-4/Su4ij7KbBh7qbbk3uenRVmEYjoTOyL1O7qHrbOPNVLlwglJw3oa0XkUnKKrWA98fGEd0377e0J3W7EVEYc_8-4uoXSuVlbraNLMjz4O9MoX19aYRNBAeWboa5o3ibr4-BilbF0Az7kkeCMhMohpFok6l0Z61atnD1-s59UE67tAIYCXGCNvQzK9x2OBVpHdX?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/HZmQ4esHyQfLbugZsaZzkpDKRxprlNiBBpyHkKIGi4e56agEYXFgl7a-40I5bgOVUqZx8sw5tfBlesZNOk0S7nMh8lm8QteZY7FCiDLwjsXz1COMNXdVWxogRgHvk0Jyahz4f7TPGsg5foyltNEYK_3K-xl76B1e1DY7Q0mTWFODZeQ7N1NMrE8gDw41trkZ?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/Su4ij7KbBh7qbbk3uenRVmEYjoTOyL1O7qHrbOPNVLlwglJw3oa0XkUnKKrWA98fGEd0377e0J3W7EVEYc_8-4uoXSuVlbraNLMjz4O9MoX19aYRNBAeWboa5o3ibr4-BilbF0Az7kkeCMhMohpFok6l0Z61atnD1-s59UE67tAIYCXGCNvQzK9x2OBVpHdX?purpose=fullsize',
    material: 'Glossy blush pink ceramic stoneware',
    dimensions: 'Cup: 6.5cm x 8cm; Pillow Saucer: 14cm x 14cm',
    capacity: 'Approx. 220 ml',
    careInstructions: 'Dishwasher & microwave safe.',
    stock: 7,
    isFeatured: true,
    rating: 4.9,
    reviewsCount: 37,
    badge: 'ONE OF ONE',
    color: '#FFAAA6',
    moodTag: 'Cozy'
  },
  {
    id: 'prod-6',
    name: 'The Wonky Wobbly Checkered Mini Vase',
    slug: 'the-wonky-wobbly-checkered-mini-vase',
    tagline: 'Delightfully asymmetrical hand-painted checkered stoneware bud vase.',
    description: 'A charming statement vase designed with hand-painted butter yellow, terracotta and mint checkered patterns. Each brush stroke is visible and delightfully tactile, perfect for wildflowers or drying hydrangeas.',
    price: 2600,
    originalPrice: 2950,
    category: 'vases',
    collection: '3D Floral & Donut Vases',
    images: [
      'https://images.openai.com/static-rsc-4/rGZJ3nfTdk0GKBFuR2kPHlLDpe78jLPBTYNit_KyzhVRvdKjTYf3Bd6OffOGmpMEXjjJWTbfmlZU0lvFWU1UrD3cjfL5FtCBfukz4v52n-cPgDs0CR1fo0R0601ASYwxbYLzX8pMQ7hh-3fxWUm7QTcU9FktnHHpOpn1oHW4AptjcCyhRVcLAb3CY6woK8ol?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/C_zOJfmc5NpLFxlLcY0e5FGnBT36Eud3MNiCPrqZVCuXD_qwCJ4kcc5JMVqR5IFFVKS93NCcZhfcY7rvsA5U4LZD3c8mmIPBqw8f39T7goTR9IqpWHoks6jNeNVotThMtrPlsqjhj3Rnn54upBQgxhwI1jrBKYfBJ8OdcCvPgi6IzUYn2yorxDM7fUEdcgEL?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/rGZJ3nfTdk0GKBFuR2kPHlLDpe78jLPBTYNit_KyzhVRvdKjTYf3Bd6OffOGmpMEXjjJWTbfmlZU0lvFWU1UrD3cjfL5FtCBfukz4v52n-cPgDs0CR1fo0R0601ASYwxbYLzX8pMQ7hh-3fxWUm7QTcU9FktnHHpOpn1oHW4AptjcCyhRVcLAb3CY6woK8ol?purpose=fullsize',
    material: 'High-fire ceramic with hand-brushed glazed checks',
    dimensions: '18cm height x 14cm width x 7cm depth',
    careInstructions: 'Water-tight. Hand-wash or wipe clean.',
    stock: 6,
    isFeatured: true,
    rating: 4.8,
    reviewsCount: 26,
    badge: 'STUDIO FAVOURITE',
    color: '#FFAAA6',
    moodTag: 'Playful'
  },
  {
    id: 'prod-7',
    name: 'The Secret Garden 3D Tulip Cup & Heart Saucer',
    slug: 'secret-garden-3d-tulip-cup-heart-saucer',
    tagline: '3D embossed pink tulips on milk white cup with red heart dotted saucer.',
    description: 'Sculpted with raised spring tulips that wrap around the cup body in cheerful pink and leafy green. Comes with a matching heart-shaped saucer decorated with dainty hand-painted crimson hearts.',
    price: 2150,
    category: 'mugs',
    collection: 'Sculptural Teacup Sets',
    images: [
      'https://images.openai.com/static-rsc-4/dG1-5HxO-MmqOfapHappXZp0_RG1PpMJ_KhNYUKkugYeVrI3qYiMQbADnixEfhK7LptTILPT3CBr8mxHs-2eMTwSphWIPUltfPvnntz2ja-92nBl01yRY8nskGW2yFHd0blJRHx_nitEZ2C0oXJhf5rsHYiI4Xr281nZfRGGsU1EB4K5zXlIst-cIRpPgSF7?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/pJXpsEnm0LKCHvccC5ZJq6mlvKTfqWfCOL0krMa9tjMfOTwcdvMJ8yeDz-mE3lsMuyvFvSmtA_rN31Oqodk6R8XMGP4FeGYENZIWd7RvgocGVi9h0bw6oCnYjl-NJADDOgDHPFQ0_SiMZeVo2fN-dJeAhv0waALrvClLC_-2JTyk3ZdiyjJXVr8Nu_6f7Lpj?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/dG1-5HxO-MmqOfapHappXZp0_RG1PpMJ_KhNYUKkugYeVrI3qYiMQbADnixEfhK7LptTILPT3CBr8mxHs-2eMTwSphWIPUltfPvnntz2ja-92nBl01yRY8nskGW2yFHd0blJRHx_nitEZ2C0oXJhf5rsHYiI4Xr281nZfRGGsU1EB4K5zXlIst-cIRpPgSF7?purpose=fullsize',
    material: 'Fine stoneware with embossed tulip relief & glossy dip',
    dimensions: 'Cup: 7.5cm x 8.5cm; Heart Saucer: 15cm x 14cm',
    capacity: 'Approx. 250 ml',
    careInstructions: 'Dishwasher & microwave safe.',
    stock: 9,
    isNew: true,
    rating: 5.0,
    reviewsCount: 23,
    badge: 'NEW',
    color: '#FA7B93',
    moodTag: 'Romantic'
  },
  {
    id: 'prod-8',
    name: 'The 3D Candy Heart Studded Mug',
    slug: 'the-3d-candy-heart-studded-mug',
    tagline: 'White cylindrical ceramic mug studded with tactile pastel 3D candy hearts.',
    description: 'Adorned with sculpted 3D candy hearts in lilac, strawberry, peach, and lemon around the entire cylinder. The chunky handle provides an ergonomic grip while your fingers explore the raised heart shapes.',
    price: 1550,
    category: 'mugs',
    collection: '3D Squiggle Mugs',
    images: [
      'https://images.openai.com/static-rsc-4/Ju-EtBAiriaG3h20mzbIdFlQXZE7Nc5Jgcz5zEkHhTOlNKpxQA3t7XWXoPLeTCUGqp81RG6zboZuy8t0Vv6NZQNq-KJ_ogP1ilq-f8dvQ_BfFfkxTgic6oy-pBnor_BjvAipa0u5XJlW4bj-oQuTFLCoEd4Lz5N2g3oXX-nIWLX_1FQOzXn18v8Io14FNpit?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/61_DMfR7qYOGj1gzZQOoN95bLC69q1iKwojgC3yxGUoau3CnhMAfg7pbq5lo1NNJHylQZ5yFGu7TCYoGASFn4E-AWfpBMSe_yH1jZ2zqU68bAgoWOpjdAxCvEesJNrdqEH2ZVnTifRtrx-iwhmukUvF6hC2j82XiDCP4yhYLw2nninOUhAteXC-BzZ5j2MRX?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/Ju-EtBAiriaG3h20mzbIdFlQXZE7Nc5Jgcz5zEkHhTOlNKpxQA3t7XWXoPLeTCUGqp81RG6zboZuy8t0Vv6NZQNq-KJ_ogP1ilq-f8dvQ_BfFfkxTgic6oy-pBnor_BjvAipa0u5XJlW4bj-oQuTFLCoEd4Lz5N2g3oXX-nIWLX_1FQOzXn18v8Io14FNpit?purpose=fullsize',
    material: 'Stoneware with raised 3D candy hearts',
    dimensions: '9.5cm height x 8.5cm diameter',
    capacity: 'Approx. 340 ml',
    careInstructions: 'Dishwasher and food safe.',
    stock: 8,
    isLimitedEdition: true,
    rating: 4.9,
    reviewsCount: 31,
    badge: 'ONE OF ONE',
    color: '#FA7B93',
    moodTag: 'Quirky'
  },
  {
    id: 'prod-9',
    name: 'The Scalloped 70s Daisy Trinket Dish',
    slug: 'the-scalloped-70s-daisy-trinket-dish',
    tagline: 'Petal-shaped blossom dish in pastel pink and baby blue for rings and charms.',
    description: 'Shaped like a five-petal retro cartoon daisy with curved scalloped edges and a contrasting pastel center. Perfect for bedside jewelry, skincare bottles, keys, or tea bags.',
    price: 750,
    category: 'oddities',
    collection: 'Catchalls & Trinkets',
    images: [
      'https://images.openai.com/static-rsc-4/ldaczL-H6IbIHw0jJeE4kBNmE5md4ViO1vfFftixEiiL3m_o_W9iZSH_YjSyFldF7-8G-ZZ3Fw_NnfJARMHyCESMlfVTDF8gOAR9nubpgnQvjY-giXgzuM4dX0Y9hxmGcd7P63nFyIVIoXTvy2i4y8e4mmXhBQh1CpnUa7aOApwufwapTYCZzWbKeKQMgqD-?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/9H2cIO32YTYU3t-ipSJFTPWoWcd_MVLNKh7Ex9L1z5aMUsbvbRqjysENnaPvDwWwfaZZq425bXIiCk5cQlPdPNOCLSxmqmvpUGC01w0K31HE8VyZ7Vumh3GIAIit4hoHKJ9djdvJYCDlWWMsgAeRzMmBN96OcRQloma-64kRrbEQ2ahveuXMU8VnuBrfvtiT?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/ldaczL-H6IbIHw0jJeE4kBNmE5md4ViO1vfFftixEiiL3m_o_W9iZSH_YjSyFldF7-8G-ZZ3Fw_NnfJARMHyCESMlfVTDF8gOAR9nubpgnQvjY-giXgzuM4dX0Y9hxmGcd7P63nFyIVIoXTvy2i4y8e4mmXhBQh1CpnUa7aOApwufwapTYCZzWbKeKQMgqD-?purpose=fullsize',
    material: 'Hand-pinched ceramic with satin glaze',
    dimensions: '12cm diameter x 2cm depth',
    careInstructions: 'Wipe clean or gentle hand wash.',
    stock: 18,
    rating: 4.9,
    reviewsCount: 45,
    badge: 'HANDMADE',
    color: '#FFAAA6',
    moodTag: 'Playful'
  },
  {
    id: 'prod-10',
    name: 'The Sprinkled Donut Ring Holder Trio',
    slug: 'sprinkled-donut-ring-holder-trio',
    tagline: 'Set of 3 glazed ceramic mini donuts with sprinkles for stacking rings.',
    description: 'Keep your favorite rings organized on these adorable glossy ceramic donuts! Includes 1 sky blue, 1 strawberry pink, and 1 lavender glaze donut with hand-painted rainbow sprinkles.',
    price: 950,
    originalPrice: 1100,
    category: 'oddities',
    collection: 'Catchalls & Trinkets',
    images: [
      'https://images.openai.com/static-rsc-4/BgyxaXHjHQN24p0MtccAxpJLdlcQXxxTtjTKvegFZORQu_P0P79AtioAPQsG3W8oHXURnXCWh3Wb_J2vm8VMG-fpW978eosQFW8a-dcjmNvF1PomB-ihNJ8hu1u3eutPX7tdHQj6lzGjJIcC-lZIFZZKpW8KwufiWh259OaOJo25jP3NDaBqe3Cqu1sJ756F?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/jo5UmQd3dbaZo8zsqCtb782TnMJ0Cbj93RO17Ew5hnyc3UbY-PXYEnF_g6jocMFds73uwNAqoo4EkZVg306RX3VzXLjJ9zdJTGF2sk2JaqqkPuUhgs9stw-wsTm6cdfFyVjc5K1S8eJ08ZT0cBNJIG2h3KJQLdzpxONCbstwBPAa_6p-Xyad7f0iXm-OhX9p?purpose=fullsize'
    ],
    thumbnail: 'https://images.openai.com/static-rsc-4/BgyxaXHjHQN24p0MtccAxpJLdlcQXxxTtjTKvegFZORQu_P0P79AtioAPQsG3W8oHXURnXCWh3Wb_J2vm8VMG-fpW978eosQFW8a-dcjmNvF1PomB-ihNJ8hu1u3eutPX7tdHQj6lzGjJIcC-lZIFZZKpW8KwufiWh259OaOJo25jP3NDaBqe3Cqu1sJ756F?purpose=fullsize',
    material: 'High-fire glossy ceramic with rainbow sprinkles',
    dimensions: '6.5cm diameter x 2.5cm height each',
    careInstructions: 'Wipe clean with a soft cloth.',
    stock: 12,
    isNew: true,
    rating: 5.0,
    reviewsCount: 52,
    badge: 'TRIO PACK',
    color: '#7BC88F',
    moodTag: 'Sweet'
  }
];

export const WORKSHOPS: Workshop[] = [
  {
    id: 'ws-1',
    name: 'Make Your Own Mug',
    slug: 'make-your-own-mug',
    tagline: 'Shape, decorate and create a mug that is completely yours.',
    description: 'Create a mug from scratch using hand-building techniques. You’ll learn how to shape the clay, build your form, add details and decorate your piece. You don’t need to be an artist. You don’t need to know what you’re doing. You just need to show up with an open mind and clothes you don’t mind getting a little messy.',
    images: [
      'https://images.openai.com/static-rsc-4/BM-2q4ppFEB6NN17i-O-ixfPV_-kmCvAIzCWbeErGh_jio2WBprxiBR6gY79Ew1ji0Mwj0k4f7rYefxMRrcK5MqfJLM99-hheYWuEu6_dCCz9-cPnDwz1QTCep2HeiKfYzUqrUUEJKsEVxN8bYflK-29_Rmh-0jTlNI2Oe4NMw86XkhWQLgzr53bAWyp17yx?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/R78IjhAHScUR4k6yg8Hsmadm163l39O2qxp47iuOObYZlYFiz6pBKk1A3CGc013YKYkqRU2EOjSFHggNMKZd7-OoFitQjZrAD6vogccf_Jj892otflJ5xOIiR_Jk4XHdPgYDokJfhFcSRuJnnWlQUf7Sw1yYIUooNxiTBs8oSwskbGvrVV67dg5WmevNi5WG?purpose=fullsize'
    ],
    price: 2200,
    duration: '2 Hours',
    difficulty: 'Beginner Friendly',
    location: 'Lucky Charm Studio, Indiranagar, Bengaluru',
    instructor: {
      name: 'Ananya & Kabir',
      role: 'Founders & Resident Mud Wizards',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
      bio: 'Lifelong ceramic experimentalists who believe wonky pottery has 10x more character than factory clones.'
    },
    availableDates: ['Sat, 29 Aug', 'Sun, 30 Aug', 'Sat, 5 Sep', 'Sun, 6 Sep'],
    availableTimes: ['11:00 AM - 1:00 PM', '3:30 PM - 5:30 PM'],
    capacity: 10,
    remainingSeats: 3,
    materialsIncluded: [
      '1.2 kg Stoneware clay',
      'All modeling & sculpting tools',
      '20+ colorful underglaze paints',
      'Studio apron & sponge cleanup kit',
      'Bisque & high-fire clear glaze firing',
      'Complimentary iced matcha & studio cookies'
    ],
    whatToBring: [
      'Trimmed fingernails make pinching much easier',
      'Clothes you don’t mind getting slightly dusty (clay washes right off!)',
      'Your sweetest ideas and open mind'
    ],
    whatYouWillMake: 'Your handmade mug after firing, food and microwave safe',
    cancellationPolicy: 'Full refund up to 48 hours prior. Rescheduling allowed with 24 hours notice.',
    isPopular: true
  },
  {
    id: 'ws-2',
    name: 'Wheel & Chill',
    slug: 'wheel-and-chill',
    tagline: 'Get messy. Spin some clay. Discover why keeping a lump of clay centred is harder than it looks.',
    description: 'Sit at the wheel and experience the wonderfully chaotic process of turning a lump of clay into something vaguely cup-shaped. You’ll learn the basics of centering, throwing and shaping.',
    images: [
      'https://images.openai.com/static-rsc-4/BNqi23nWsG0VypaDZQL6MUGkGD5EFaIJNbQkFF2WCLpYRc3VKF9R5PvAZ-flQG5myOWV7nNrTAyjHZhDjsypn3Hrjs7AeLsPbFnAMWbtML9VMNWTZ3ZxSOWn44EyWOsSzMf8Wwntz5fhj5BeOuPYxwSS-xqUAVuGKYeyyQclrkexjJEZlaKYd5YzHzk_-gF0?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/sa3Zk37KP27zvUao0_D-nHdIwdyXVRUacVzzj-k3WkiQl9VBUfTi0wic8e5UqICriAhIcCeA6mof5-_OxgPyNv_HZsUeuZU0yH7gU1r09ECn-WqhMk-ywkwcT5Xo3YJSp8GBDhGEw-Ac-u6wsewG6nxGyhYF7QjrgMaObl7RYG9xm5TCr7Lk912wpGyePlka?purpose=fullsize'
    ],
    price: 2600,
    duration: '2 Hours',
    difficulty: 'Beginner Friendly',
    location: 'Lucky Charm Studio, Indiranagar, Bengaluru',
    instructor: {
      name: 'Rohan Varma',
      role: 'Wheel Specialist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
      bio: 'Master of Japanese Shimpo pottery wheels and patient teacher.'
    },
    availableDates: ['Sat, 29 Aug', 'Sat, 5 Sep', 'Sun, 13 Sep'],
    availableTimes: ['10:30 AM - 12:30 PM', '2:30 PM - 4:30 PM'],
    capacity: 8,
    remainingSeats: 2,
    materialsIncluded: [
      'Shimpo electric wheel station',
      'Clay throwing allowance',
      'Trimming tools & ribs',
      'Choice of 8 dipping glazes',
      'Kiln firing & finishing'
    ],
    whatToBring: ['Comfortable clothes and closed-toe shoes'],
    whatYouWillMake: 'Up to 2 wheel-thrown ceramic vessels (cups, bowls or mini vases)',
    cancellationPolicy: 'Full refund up to 48 hours before session.',
    isPopular: true
  },
  {
    id: 'ws-3',
    name: 'Paint Your Own Pottery',
    slug: 'paint-your-own-pottery',
    tagline: 'Pick your piece, pick your colours and let your imagination do the rest.',
    description: 'Choose your ceramic piece. Choose your colours. Paint whatever your heart tells you. There are no rules. Except maybe don’t paint the table. Perfect for friends, dates, families and beginners.',
    images: [
      'https://images.openai.com/static-rsc-4/3WUzusiKG6Ra7brsCa9qqqy5x7M-ySefX87Hrq2NdKPESacaviCFdn3mfar3I4sWpGOY1dTfrCGuBHa_fD7AdZYeFDf3KzN921LtOH4jCn3W4-cmjp58wo_XvUZsxkuAuvZJOjwikUuUfASGbhgtRK8MITNmt1ZfFkgljXwhvv2EKx8b_JrA3V-m0N_iJrpg?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/L-5a9gF-EoTgk8cjgbazWgNRpA0vIoLjw74lj2gQCKPxisdFMlK-J7lyrcyR7z5S_ug8QYbF_JVRk3aX0-bPciRIfxJEchQIrjjni_bP-Og0sbBVE2KmAQwBTuimlfZPnUBpkIffYVVYRQvRNaKy5rzRalZCluiPEGyBRkqKxxkQEDLK8XAp-Us4AFV08b7f?purpose=fullsize'
    ],
    price: 1600,
    duration: '2 Hours',
    difficulty: 'All Levels',
    location: 'Lucky Charm Studio, Indiranagar, Bengaluru',
    instructor: {
      name: 'Pooja Nair',
      role: 'Illustrator & Glaze Artist',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop',
      bio: 'Color theory addict and hand-painted surface illustrator.'
    },
    availableDates: ['Sun, 30 Aug', 'Wed, 2 Sep', 'Sun, 6 Sep'],
    availableTimes: ['11:00 AM - 1:00 PM', '4:00 PM - 6:00 PM'],
    capacity: 12,
    remainingSeats: 6,
    materialsIncluded: [
      'Choice of 1 pre-made bisque piece (Mug, Bowl, or Plate)',
      '24 underglaze paint colors, fine brushes & stencils',
      'Clear gloss glaze dipping & firing'
    ],
    whatToBring: ['Just yourself and some fun color ideas!'],
    whatYouWillMake: 'One beautifully painted, food-safe ceramic piece.',
    cancellationPolicy: 'Refund up to 24 hours in advance.',
    isPopular: false
  },
  {
    id: 'ws-4',
    name: 'Hand-Building Club',
    slug: 'hand-building-club',
    tagline: 'No wheel required. Just your hands, some clay and a whole lot of possibilities.',
    description: 'No wheel. No complicated techniques. Just clay and your hands. Create bowls, plates, trinket dishes, sculptures and whatever strange little object your imagination comes up with.',
    images: [
      'https://images.openai.com/static-rsc-4/DYGnsK6Vigqvz6SB2Mz9YvAuW6I-HsVkBwuuQV4CNm5mITldDZtdlE-hK2BWYtMSEL2HDElsoxmNG7IWRoAQbRwHy05Q9bg4TxjRQpaueKknZHy1omibyvndiFkOaAHhUve7BJnipFWhliKM7TBZVAWY_cJ7nd1NRK1MoHDa6fMeu83w5Gm0F_Wxsw1Y-JLL?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/WM83bvCmP_fnbhPCPG4I6hRDLGkVAn1Q7IsK6H25rRdjnMSdDqvjX6z92lWgupX8_w4IHRQLTtFHXqUt0YAAQtpBXsNRLao0Kcnp6ijIFSfGydHzPdxwWyzADWd3UIeuC9v-wVqqEgl4AKGtw19f8_Zx6JmE-SomX6corE9w_N5isVojHWhMIfrkiCDw3Vp?purpose=fullsize'
    ],
    price: 2100,
    duration: '2 Hours',
    difficulty: 'Beginner Friendly',
    location: 'Lucky Charm Studio, Indiranagar, Bengaluru',
    instructor: {
      name: 'Ananya Roy',
      role: 'Hand-Building Lead',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
      bio: 'Lover of slab work, pinch pots, and textured pinch dishes.'
    },
    availableDates: ['Sat, 29 Aug', 'Sun, 6 Sep', 'Sat, 12 Sep'],
    availableTimes: ['2:00 PM - 4:00 PM'],
    capacity: 10,
    remainingSeats: 5,
    materialsIncluded: [
      'Clay slabs and pinch balls',
      'Full sculpting toolkit & texture stamps',
      'Underglaze coloring & glaze fire'
    ],
    whatToBring: ['Your hands and creative energy.'],
    whatYouWillMake: 'Bowls, plates, or decorative sculptures ready after firing.',
    cancellationPolicy: 'Refund up to 48 hours prior.',
    isPopular: false
  },
  {
    id: 'ws-5',
    name: 'Date With Clay ♡',
    slug: 'date-with-clay',
    tagline: 'Skip the predictable dinner-and-movie routine. Make something together instead.',
    description: 'A creative date idea for two people who’d rather make memories than just scroll through menus. A relaxed pottery session designed for two with chill music, clay for both, and lots of laughs.',
    images: [
      'https://images.openai.com/static-rsc-4/6Bnq_CI1W78KKaHmlcWTOEtd_w39sPVgRI3cPDa6TuCoDsrb5clkMe2aZwOlNix_ILGCPNtyJlHReTj98CsiTQQ8U74X9wxf2uaXUOQOntLI3gpUI4sgltDDTeaGI-IIDdTuAEY0ODzHtScxVDwGidYryJMGrDKA4VgHpszk6CAobwZyovSMpugcSV4RF08-?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/BM-2q4ppFEB6NN17i-O-ixfPV_-kmCvAIzCWbeErGh_jio2WBprxiBR6gY79Ew1ji0Mwj0k4f7rYefxMRrcK5MqfJLM99-hheYWuEu6_dCCz9-cPnDwz1QTCep2HeiKfYzUqrUUEJKsEVxN8bYflK-29_Rmh-0jTlNI2Oe4NMw86XkhWQLgzr53bAWyp17yx?purpose=fullsize'
    ],
    price: 4400,
    duration: '2.5 Hours (For Two)',
    difficulty: 'Couples',
    location: 'Lucky Charm Studio, Indiranagar, Bengaluru',
    instructor: {
      name: 'Ananya & Kabir',
      role: 'Studio Co-Founders',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
      bio: 'Curators of joyful ceramic date memories.'
    },
    availableDates: ['Fri, 28 Aug', 'Fri, 4 Sep', 'Sat, 5 Sep'],
    availableTimes: ['6:30 PM - 9:00 PM'],
    capacity: 6,
    remainingSeats: 2,
    materialsIncluded: [
      'Complete pottery materials for 2 people',
      'Complimentary drinks & sweet bites',
      'Studio polaroid keepsake',
      'Double firing and glaze packaging'
    ],
    whatToBring: ['Your favorite human and a great sense of humor.'],
    whatYouWillMake: 'Two finished ceramic pieces made for each other.',
    cancellationPolicy: 'Refund or reschedule up to 72 hours before start.',
    isPopular: true
  },
  {
    id: 'ws-6',
    name: 'Clay & Friends',
    slug: 'clay-and-friends',
    tagline: 'Bring your people. We’ll bring the clay.',
    description: 'Birthday? Girls’ day? Team outing? Just need an excuse to get messy? Bring your group and we’ll create a private pottery experience for you.',
    images: [
      'https://images.openai.com/static-rsc-4/R78IjhAHScUR4k6yg8Hsmadm163l39O2qxp47iuOObYZlYFiz6pBKk1A3CGc013YKYkqRU2EOjSFHggNMKZd7-OoFitQjZrAD6vogccf_Jj892otflJ5xOIiR_Jk4XHdPgYDokJfhFcSRuJnnWlQUf7Sw1yYIUooNxiTBs8oSwskbGvrVV67dg5WmevNi5WG?purpose=fullsize',
      'https://images.openai.com/static-rsc-4/4puq1lKIEQINPLDIsDpUDMSVTX_yWMf8qCwRyGToQTMBrMvCBpe7fr9GeB23V_tMYlmYeg48gTWYkRQomqpOLU1BFq9ofGIZbsa4JrOBCfcdwfVsTLyjoKNGjp7rW4uQlz3PaNUIA0XZf4-WdB4PhLaRgdOVSzPJkAJNZFR78-C7alqor4K2lscwPBf9CNJf?purpose=fullsize'
    ],
    price: 1800,
    duration: '2.5 Hours (Per Person)',
    difficulty: 'All Levels',
    location: 'Lucky Charm Studio, Indiranagar, Bengaluru',
    instructor: {
      name: 'Lucky Charm Studio Team',
      role: 'Host Collective',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
      bio: 'Passionate hosts for group parties, celebrations, and team clay sessions.'
    },
    availableDates: ['Thu, 27 Aug', 'Sat, 29 Aug', 'Sun, 30 Aug', 'Sat, 5 Sep'],
    availableTimes: ['Flexible by request · 11:00 AM / 3:00 PM / 6:00 PM'],
    capacity: 20,
    remainingSeats: 12,
    materialsIncluded: [
      'Dedicated private studio space & music playlist control',
      'All clay, glazes, and firing for every guest',
      'Party drinks & snack spread'
    ],
    whatToBring: ['Your favorite squad.'],
    whatYouWillMake: 'Everyone crafts and takes home their own ceramic creation.',
    cancellationPolicy: 'Custom private event policy.',
    isPopular: true
  }
];

export const MAKING_STEPS = [
  {
    step: '01',
    title: 'SHAPE',
    description: 'We start with raw clay and slowly turn it into something new.'
  },
  {
    step: '02',
    title: 'DETAIL',
    description: 'Textures, handles, patterns, faces, flowers and all the tiny details that give a piece its personality.'
  },
  {
    step: '03',
    title: 'FIRE',
    description: 'Into the kiln it goes. This is where patience becomes part of the process.'
  },
  {
    step: '04',
    title: 'GLAZE',
    description: 'Colour, texture and finish are added by hand.'
  },
  {
    step: '05',
    title: 'SECOND FIRE',
    description: 'One more trip into the kiln.'
  },
  {
    step: '06',
    title: 'LUCKY YOU',
    description: 'Your new ceramic is ready to find its forever home.'
  }
];

export const WHY_LUCKY_CHARM = [
  {
    title: 'HANDMADE',
    description: 'Every piece passes through human hands, which means every piece has its own tiny personality.',
    icon: 'heart'
  },
  {
    title: 'SMALL BATCHES',
    description: 'We make things slowly, thoughtfully and in limited quantities.',
    icon: 'sparkles'
  },
  {
    title: 'MADE TO BE USED',
    description: 'Pretty things are nice. Pretty things you can actually use? Even better.',
    icon: 'coffee'
  },
  {
    title: 'A PLACE TO CREATE',
    description: 'Our studio isn’t just where we make ceramics. It’s where you can make them too.',
    icon: 'smile'
  }
];

export const WORKSHOP_PROCESS_STEPS = [
  {
    step: '01',
    title: 'BOOK',
    description: 'Choose your workshop and preferred date.'
  },
  {
    step: '02',
    title: 'SHOW UP',
    description: 'Come to the studio. Wear something comfortable.'
  },
  {
    step: '03',
    title: 'GET MESSY',
    description: 'Learn, experiment and make something.'
  },
  {
    step: '04',
    title: 'WE DO THE MAGIC',
    description: 'Your pieces are dried, glazed and fired.'
  },
  {
    step: '05',
    title: 'PICK UP',
    description: 'We’ll let you know when your finished ceramic is ready.'
  }
];

export const MASTER_OF_THE_WEEK: Artist = {
  id: 'artist-1',
  name: 'Ananya Roy',
  handle: '@ananya_clays',
  title: 'Founder & Mud Alchemist',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
  studioImage: 'https://images.openai.com/static-rsc-4/BM-2q4ppFEB6NN17i-O-ixfPV_-kmCvAIzCWbeErGh_jio2WBprxiBR6gY79Ew1ji0Mwj0k4f7rYefxMRrcK5MqfJLM99-hheYWuEu6_dCCz9-cPnDwz1QTCep2HeiKfYzUqrUUEJKsEVxN8bYflK-29_Rmh-0jTlNI2Oe4NMw86XkhWQLgzr53bAWyp17yx?purpose=fullsize',
  quote: 'Pottery should have a pulse. If an object is too symmetrical, it feels like it came from a robot without feelings.',
  bio: 'Trained in traditional throwing techniques before realizing she desperately wanted to make mugs with funny little handles and cartoon vases. Started Lucky Charm in Bengaluru with one stubborn Shimpo wheel and bags of terracotta.',
  favoritePiece: 'The Sweetheart Tunnel Mug in Strawberry Blush',
  playlistPick: 'Khruangbin + 80s Disco while trimming pots',
  philosophy: 'Imperfection is where the human touch lives. The thumb marks, the slightly wonky handle, the drippy glaze — that is what makes an object yours.',
  socialUrl: 'https://instagram.com'
};

export const COMMUNITY_CREATIONS: CommunityCreation[] = [
  {
    id: 'com-1',
    creatorName: 'Maya Sharma',
    handle: '@maya_makes',
    image: 'https://images.openai.com/static-rsc-4/ldvy9VJrLFBkPlnYoaGchbCMgCfgGIdQ19_g4jZH_mDruzKWgV6omhCS7cEU7ePdqHcDwKa6u-zDPNHxLjrSjSrbmXinklgCwNKkOyo1TvtLopRongVZGwT39VxHWuib0eZC7SoF1ANU1cmqkR0fUzfoAZJxsMCn25FIfM3Jxkg-hibDTcxxJorFn-iSh93K?purpose=fullsize',
    title: 'The Existential Espresso Cup',
    caption: 'Made this sweet little cup during the Saturday workshop. It judges me whenever I make decaf.',
    likes: 342,
    workshopAttended: 'Make Your Own Mug',
    shapeClass: 'blob-shape-1'
  },
  {
    id: 'com-2',
    creatorName: 'Tanvi & Dev',
    handle: '@dev.tanvi',
    image: 'https://images.openai.com/static-rsc-4/ldaczL-H6IbIHw0jJeE4kBNmE5md4ViO1vfFftixEiiL3m_o_W9iZSH_YjSyFldF7-8G-ZZ3Fw_NnfJARMHyCESMlfVTDF8gOAR9nubpgnQvjY-giXgzuM4dX0Y9hxmGcd7P63nFyIVIoXTvy2i4y8e4mmXhBQh1CpnUa7aOApwufwapTYCZzWbKeKQMgqD-?purpose=fullsize',
    title: 'Wavy Snack Bowls',
    caption: 'Sunday pottery date results! Neither of us had touched clay before and now we are obsessed.',
    likes: 512,
    workshopAttended: 'Date With Clay ♡',
    shapeClass: 'scallop-card'
  },
  {
    id: 'com-3',
    creatorName: 'Zoya K.',
    handle: '@zoyacreates',
    image: 'https://images.openai.com/static-rsc-4/rGZJ3nfTdk0GKBFuR2kPHlLDpe78jLPBTYNit_KyzhVRvdKjTYf3Bd6OffOGmpMEXjjJWTbfmlZU0lvFWU1UrD3cjfL5FtCBfukz4v52n-cPgDs0CR1fo0R0601ASYwxbYLzX8pMQ7hh-3fxWUm7QTcU9FktnHHpOpn1oHW4AptjcCyhRVcLAb3CY6woK8ol?purpose=fullsize',
    title: 'Triple Spout Flower Vase',
    caption: 'First vase. Definitely not the last. The glazes melted together into pure magic!',
    likes: 289,
    workshopAttended: 'Hand-Building Club',
    shapeClass: 'blob-shape-2'
  },
  {
    id: 'com-4',
    creatorName: 'Arjun Mehta',
    handle: '@arjunm',
    image: 'https://images.openai.com/static-rsc-4/BgyxaXHjHQN24p0MtccAxpJLdlcQXxxTtjTKvegFZORQu_P0P79AtioAPQsG3W8oHXURnXCWh3Wb_J2vm8VMG-fpW978eosQFW8a-dcjmNvF1PomB-ihNJ8hu1u3eutPX7tdHQj6lzGjJIcC-lZIFZZKpW8KwufiWh259OaOJo25jP3NDaBqe3Cqu1sJ756F?purpose=fullsize',
    title: 'Sleepy Clover Trinket Dish',
    caption: 'Best 2 hours of therapeutic clay therapy after a brutal work week in tech.',
    likes: 418,
    workshopAttended: 'Make Your Own Mug',
    shapeClass: 'blob-shape-3'
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'journal-1',
    slug: '5-things-you-can-make-with-clay-as-a-beginner',
    title: '5 Things You Can Make With Clay as a Beginner',
    subtitle: 'No pottery wheel or fancy tools required. Just your hands and some curiosity.',
    category: 'Beginner Guide',
    readTime: '4 min read',
    date: 'August 18, 2026',
    author: 'Ananya Roy',
    coverImage: 'https://images.openai.com/static-rsc-4/DYGnsK6Vigqvz6SB2Mz9YvAuW6I-HsVkBwuuQV4CNm5mITldDZtdlE-hK2BWYtMSEL2HDElsoxmNG7IWRoAQbRwHy05Q9bg4TxjRQpaueKknZHy1omibyvndiFkOaAHhUve7BJnipFWhliKM7TBZVAWY_cJ7nd1NRK1MoHDa6fMeu83w5Gm0F_Wxsw1Y-JLL?purpose=fullsize',
    excerpt: 'Stepping into a ceramic studio can feel intimidating with all the wheels and mysterious tools. Here are 5 delightful objects anyone can sculpt on day one.',
    content: [
      '1. The Pinch Pot Snack Bowl: The ancient technique of pinching a ball of clay with your thumb and fingers creates organic, warm bowls with natural character.',
      '2. The Cloud Trinket Dish: Roll out a flat slab and cut out puffy, cloud-like curves to hold your daily jewelry.',
      '3. The Chubby-Handled Mug: Hand-building walls from clay coils lets you sculpt chunky, oversized handles that feel amazing to hold.',
      '4. The Wobbly Taper Candle Holder: Shape a mushroom cap or ruffled saucer that catches dripping wax with whimsical charm.',
      '5. Miniature Lucky Creatures: Tiny clay charms, monster heads, and flower buds that bring instant smiles.'
    ],
    pullQuote: 'You don’t need years of training to make something you’ll cherish for decades.'
  },
  {
    id: 'journal-2',
    slug: 'why-handmade-ceramics-are-never-exactly-the-same',
    title: 'Why Handmade Ceramics Are Never Exactly the Same',
    subtitle: 'Industrial perfection is boring. Here’s why we celebrate the fingerprints and wobbles.',
    category: 'Studio Philosophy',
    readTime: '5 min read',
    date: 'August 12, 2026',
    author: 'Kabir Sen',
    coverImage: 'https://images.openai.com/static-rsc-4/0Qu7UT_XSZztTtAPD0jDb-wIVio1mcW1HleJiksV0biKXRJH4vb9JEbSKKAO5P-jshP3MCcDv6x6q-wSEnu2jp0acQyQSXxoiari8BkVRA7aP5EaRLlZA5NJg6VPmTf8Z1ZAC2xSLz9YBMrpLK1txSMYtadtEGapnQw3g5T3pgu_WdqdlUZ_7Y1b-1j9hZPq?purpose=fullsize',
    excerpt: 'When you drink coffee from a mass-produced ceramic mug, it’s functional. When you drink coffee from a wonky pastel cup, you have a companion.',
    content: [
      'We live in a world surrounded by injection-molded plastic, brushed stainless steel, and sterilized symmetry. That is precisely why clay is the ultimate antidote.',
      'When you hold a piece of stoneware that was pulled on a wheel by human palms, your fingers naturally fit into the subtle grooves left by the maker. The slight wobble at the rim isn’t a defect—it’s the fingerprint of a living moment.',
      'At Lucky Charm, our ceramics never try to impersonate factory dinnerware. We want objects that make you smile when you open your kitchen cabinet at 7:15 AM.'
    ],
    pullQuote: 'Your morning coffee tastes 40% better when your mug is giving you a knowing look.'
  },
  {
    id: 'journal-3',
    slug: 'how-to-take-care-of-your-favourite-ceramic-mug',
    title: 'How to Take Care of Your Favourite Ceramic Mug',
    subtitle: 'Keep your handmade ceramics happy and healthy for decades to come.',
    category: 'Care Guide',
    readTime: '3 min read',
    date: 'August 5, 2026',
    author: 'Pooja Nair',
    coverImage: 'https://images.openai.com/static-rsc-4/Su4ij7KbBh7qbbk3uenRVmEYjoTOyL1O7qHrbOPNVLlwglJw3oa0XkUnKKrWA98fGEd0377e0J3W7EVEYc_8-4uoXSuVlbraNLMjz4O9MoX19aYRNBAeWboa5o3ibr4-BilbF0Az7kkeCMhMohpFok6l0Z61atnD1-s59UE67tAIYCXGCNvQzK9x2OBVpHdX?purpose=fullsize',
    excerpt: 'Treat your ceramics with a little love and they’ll be around for a long time.',
    content: [
      'Dishwasher: Most high-fired stoneware is dishwasher-safe, but gentle hand-washing with mild soap keeps the glaze glossy for longer.',
      'Microwave: Perfectly fine for food-safe glazes! Just avoid extreme thermal shocks, like taking a cup straight from the fridge and microwaving boiling liquid.',
      'Avoid sudden temperature drops and rough knocks against stone counters.',
      'Embrace the patina: Over years of tea and coffee, fine craze lines in some glazes become a testament to hundreds of cozy mornings.'
    ]
  },
  {
    id: 'journal-4',
    slug: 'the-art-of-being-bad-at-pottery',
    title: 'The Art of Being Bad at Pottery',
    subtitle: 'Why letting go of perfection is the most therapeutic thing you can do this weekend.',
    category: 'Mindfulness',
    readTime: '4 min read',
    date: 'July 28, 2026',
    author: 'Ananya Roy',
    coverImage: 'https://images.openai.com/static-rsc-4/BNqi23nWsG0VypaDZQL6MUGkGD5EFaIJNbQkFF2WCLpYRc3VKF9R5PvAZ-flQG5myOWV7nNrTAyjHZhDjsypn3Hrjs7AeLsPbFnAMWbtML9VMNWTZ3ZxSOWn44EyWOsSzMf8Wwntz5fhj5BeOuPYxwSS-xqUAVuGKYeyyQclrkexjJEZlaKYd5YzHzk_-gF0?purpose=fullsize',
    excerpt: 'If you are too afraid of breaking a piece, you will never push the clay thin enough to discover something extraordinary.',
    content: [
      '1. Clay has memory. If you force a form to bend when it wants to snap, it will quietly wait until the kiln firing to protest.',
      '2. Handles should always feel juicy in the hand.',
      '3. Color changes everything. A grumpy mug in beige is sad; in strawberry blush or butter yellow, it is iconic.',
      '4. Pottery teaches you non-attachment. Sometimes a bowl collapses on the wheel, and that is just an invitation to laugh and start fresh.'
    ]
  }
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: 'https://images.openai.com/static-rsc-4/ldvy9VJrLFBkPlnYoaGchbCMgCfgGIdQ19_g4jZH_mDruzKWgV6omhCS7cEU7ePdqHcDwKa6u-zDPNHxLjrSjSrbmXinklgCwNKkOyo1TvtLopRongVZGwT39VxHWuib0eZC7SoF1ANU1cmqkR0fUzfoAZJxsMCn25FIfM3Jxkg-hibDTcxxJorFn-iSh93K?purpose=fullsize',
    caption: 'Fresh morning coffee in our sculpted bow teacup! Which pastel color are you today? 🌈☕️',
    likes: '1,420',
    comments: '84'
  },
  {
    id: 'ig-2',
    image: 'https://images.openai.com/static-rsc-4/ldaczL-H6IbIHw0jJeE4kBNmE5md4ViO1vfFftixEiiL3m_o_W9iZSH_YjSyFldF7-8G-ZZ3Fw_NnfJARMHyCESMlfVTDF8gOAR9nubpgnQvjY-giXgzuM4dX0Y9hxmGcd7P63nFyIVIoXTvy2i4y8e4mmXhBQh1CpnUa7aOApwufwapTYCZzWbKeKQMgqD-?purpose=fullsize',
    caption: 'Tiny scalloped petal dishes keeping daily rings & treasures safe 🌸💍',
    likes: '2,180',
    comments: '112'
  },
  {
    id: 'ig-3',
    image: 'https://images.openai.com/static-rsc-4/BM-2q4ppFEB6NN17i-O-ixfPV_-kmCvAIzCWbeErGh_jio2WBprxiBR6gY79Ew1ji0Mwj0k4f7rYefxMRrcK5MqfJLM99-hheYWuEu6_dCCz9-cPnDwz1QTCep2HeiKfYzUqrUUEJKsEVxN8bYflK-29_Rmh-0jTlNI2Oe4NMw86XkhWQLgzr53bAWyp17yx?purpose=fullsize',
    caption: 'Studio chaos in full swing. Hands covered in wet slip and hearts full! 💛',
    likes: '984',
    comments: '43'
  },
  {
    id: 'ig-4',
    image: 'https://images.openai.com/static-rsc-4/5YYuq4upBHv4jj16sofSaZKpWuW5BdnVzbXAZCWA97k8pLCAR5bxJez1JoHlRMceelMv4zsEE06hDizuAwtr1t_S30S3UzeykvYCeFfEXBVLbokv7hDdYzjUwVoGQ5tvW7EuHG2WajG60-Wc4YUAMgK7QT44CsIt7VW31CQB005GqSinLHpPvD4L5l3L1n0z?purpose=fullsize',
    caption: 'The 3D Daisy Meadow Vase family portrait basking in the afternoon sunlight 🌼',
    likes: '3,105',
    comments: '167'
  },
  {
    id: 'ig-5',
    image: 'https://images.openai.com/static-rsc-4/dG1-5HxO-MmqOfapHappXZp0_RG1PpMJ_KhNYUKkugYeVrI3qYiMQbADnixEfhK7LptTILPT3CBr8mxHs-2eMTwSphWIPUltfPvnntz2ja-92nBl01yRY8nskGW2yFHd0blJRHx_nitEZ2C0oXJhf5rsHYiI4Xr281nZfRGGsU1EB4K5zXlIst-cIRpPgSF7?purpose=fullsize',
    caption: 'Tulip cups and sweet heart saucers ready for cozy weekend morning rituals ♡',
    likes: '1,890',
    comments: '62'
  },
  {
    id: 'ig-6',
    image: 'https://images.openai.com/static-rsc-4/4puq1lKIEQINPLDIsDpUDMSVTX_yWMf8qCwRyGToQTMBrMvCBpe7fr9GeB23V_tMYlmYeg48gTWYkRQomqpOLU1BFq9ofGIZbsa4JrOBCfcdwfVsTLyjoKNGjp7rW4uQlz3PaNUIA0XZf4-WdB4PhLaRgdOVSzPJkAJNZFR78-C7alqor4K2lscwPBf9CNJf?purpose=fullsize',
    caption: 'Studio shelves freshly stocked with wonky, lovable ceramics! Friday drop is live ✨',
    likes: '2,450',
    comments: '95'
  },
  {
    id: 'ig-7',
    image: 'https://images.openai.com/static-rsc-4/BNqi23nWsG0VypaDZQL6MUGkGD5EFaIJNbQkFF2WCLpYRc3VKF9R5PvAZ-flQG5myOWV7nNrTAyjHZhDjsypn3Hrjs7AeLsPbFnAMWbtML9VMNWTZ3ZxSOWn44EyWOsSzMf8Wwntz5fhj5BeOuPYxwSS-xqUAVuGKYeyyQclrkexjJEZlaKYd5YzHzk_-gF0?purpose=fullsize',
    caption: 'Pottery wheel in motion. Spinning pure happiness one cup at a time 🌀',
    likes: '1,720',
    comments: '78'
  },
  {
    id: 'ig-8',
    image: 'https://images.openai.com/static-rsc-4/3WUzusiKG6Ra7brsCa9qqqy5x7M-ySefX87Hrq2NdKPESacaviCFdn3mfar3I4sWpGOY1dTfrCGuBHa_fD7AdZYeFDf3KzN921LtOH4jCn3W4-cmjp58wo_XvUZsxkuAuvZJOjwikUuUfASGbhgtRK8MITNmt1ZfFkgljXwhvv2EKx8b_JrA3V-m0N_iJrpg?purpose=fullsize',
    caption: 'Freshly glazed ceramics waiting patiently for their high-fire kiln transformation 🔥',
    likes: '2,890',
    comments: '134'
  }
];

export const FAQS = {
  shopping: [
    {
      q: 'Are all products handmade?',
      a: 'Yes. Every Lucky Charm ceramic is made by hand in small batches.'
    },
    {
      q: 'Will my piece look exactly like the photo?',
      a: 'Not necessarily — and that’s part of the charm. Handmade ceramics naturally have small variations in shape, glaze and colour.'
    },
    {
      q: 'Are your products food safe?',
      a: 'Only products specifically marked as food-safe should be used for food or beverages. All tableware, mugs, and bowls are 100% lead-free and food-safe.'
    },
    {
      q: 'Do you accept custom orders?',
      a: 'Selected custom orders may be available depending on the design, quantity and timeline. Visit our Custom / Bespoke page to discuss your idea.'
    }
  ],
  shipping: [
    {
      q: 'Where do you ship?',
      a: 'We ship across India with specialized biodegradable protective ceramic packaging.'
    },
    {
      q: 'How long does shipping take?',
      a: 'Orders are generally dispatched within 2-3 business days, followed by standard courier transit time (3-5 days).'
    },
    {
      q: 'What if my ceramic arrives damaged?',
      a: 'Please contact us as soon as possible with photographs of the packaging and damaged product. We’ll help resolve the issue immediately with a replacement or full refund.'
    }
  ],
  workshops: [
    {
      q: 'Do I need previous pottery experience?',
      a: 'Nope. Our beginner workshops are designed for people who have never touched clay before.'
    },
    {
      q: 'What should I wear?',
      a: 'Something comfortable that you don’t mind getting a little dirty. Clay washes out easily!'
    },
    {
      q: 'Do I get to take my piece home?',
      a: 'Yes — once it has been properly dried, glazed and fired.'
    },
    {
      q: 'How long does firing take?',
      a: 'Firing and finishing can take 2 to 3 weeks depending on the piece and studio schedule. Your exact pickup timeline will be shared after the workshop.'
    },
    {
      q: 'Can I come alone?',
      a: 'Absolutely! Our studio is warm, welcoming, and strangers quickly become tablemates.'
    },
    {
      q: 'Can I book for a group?',
      a: 'Yes. Check out our Clay & Friends workshop or contact us for private events and corporate team sessions.'
    }
  ]
};

export const REVIEWS = [
  {
    id: 'rev-1',
    author: 'Pooja V.',
    rating: 5,
    date: '2 days ago',
    title: 'The best mug I own!',
    comment: 'The handle is so chunky and comfortable to hold. Drinking morning tea from this makes my entire day brighter.'
  },
  {
    id: 'rev-2',
    author: 'Karan M.',
    rating: 5,
    date: '1 week ago',
    title: 'Unbelievably fun workshop',
    comment: 'Came in knowing zero pottery and walked out with two cute mugs! The instructors are patient, playful, and so warm.'
  },
  {
    id: 'rev-3',
    author: 'Samira R.',
    rating: 5,
    date: '2 weeks ago',
    title: 'Packed with extreme care',
    comment: 'Was worried about transit chipping, but the honeycomb wrap was fortress-level! The glaze colors are even prettier in person.'
  }
];

