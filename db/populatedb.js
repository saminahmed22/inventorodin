#! /usr/bin/env node

const { Client } = require("pg");

const SQL = `

-- Creates and populates suppliers table

CREATE TABLE IF NOT EXISTS suppliers (
  supplier_id   INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  supplier_name VARCHAR(255),
  phone_number  VARCHAR(20),
  email         VARCHAR(255),
  address       VARCHAR(255)
);

INSERT INTO suppliers (supplier_name, phone_number, email, address)
VALUES
  ('Unknown',                NULL,             NULL,                          NULL),
  ('SoleSource Global',      '+1-800-765-4321', 'contact@solesource.com',     '123 Commerce Ave, New York, NY 10001'),
  ('StepUp Supply Co.',      '+1-312-456-7890', 'info@stepupsupply.com',      '456 Market St, Chicago, IL 60601'),
  ('Footwear Foundry',       '+1-213-987-6543', 'hello@footwearfoundry.com',  '789 Industry Blvd, Los Angeles, CA 90001'),
  ('PrimeStride Wholesale',  '+1-404-321-0987', 'sales@primestride.com',      '321 Trade Rd, Atlanta, GA 30301'),
  ('UpperCraft Suppliers',   '+1-617-654-3210', 'support@uppercraft.com',     '654 Craft Lane, Boston, MA 02101'),
  ('TreadWell Trading',      '+1-602-111-2233', 'trade@treadwell.com',        '987 Desert Way, Phoenix, AZ 85001'),
  ('KickStart Distributors', '+1-206-444-5566', 'dist@kickstart.com',         '147 Harbor Dr, Seattle, WA 98101'),
  ('HeelToe Imports',        '+1-305-777-8899', 'imports@heeltoe.com',        '258 Bay Rd, Miami, FL 33101'),
  ('OutSole Origins',        '+1-713-222-3344', 'origins@outsole.com',        '369 Gulf St, Houston, TX 77001'),
  ('LaceLine Logistics',     '+1-702-555-6677', 'logistics@laceline.com',     '741 Strip Blvd, Las Vegas, NV 89101');

-- Creates and populates categories table

CREATE TABLE IF NOT EXISTS categories (
  category_id   INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  category_name        VARCHAR(255)
);

INSERT INTO categories (category_name)
VALUES
  ('Uncategorized'),
  ('Sneakers'),
  ('Boots'),
  ('Sandals'),
  ('Loafers'),
  ('Heels'),
  ('Flats'),
  ('Athletic'),
  ('Formal'),
  ('Slippers'),
  ('Outdoor');


-- Creates and populates products table

CREATE TABLE IF NOT EXISTS products (
  product_id    INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  product_name          VARCHAR(255),
  product_description   VARCHAR(255) DEFAULT 'No description was provided',
  price         NUMERIC(100, 2),
  quantity      INTEGER,
  category_id   INTEGER DEFAULT 1,
  supplier_id   INTEGER DEFAULT 1,
  sku           VARCHAR(255),
  image_link    VARCHAR(255) DEFAULT 'https://www.brasscraft.com/wp-content/uploads/2017/01/no-image-available.png',
  created_at    TIMESTAMP DEFAULT NOW(),
  last_modified TIMESTAMP DEFAULT NOW()
);


INSERT INTO products (product_name, product_description, price, quantity, category_id, supplier_id, sku, image_link)
VALUES
  ('Nike Air Force 1 Low',         'Classic white leather low-top sneaker with Air cushioning and pivot circle rubber outsole.',                        109.99,  120, 2,  2,  'SNK-001', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'),
  ('Adidas Stan Smith',            'Iconic minimalist tennis sneaker in white with green heel tab and perforated 3-Stripes.',                            89.99,   95,  2,  3,  'SNK-002', 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a'),
  ('Timberland 6-Inch Premium',    'Waterproof nubuck leather boot with seam-sealed construction and lug outsole for rugged terrain.',                  198.00,  60,  3,  4,  'BOT-001', 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0'),
  ('Dr. Martens 1460',             'Iconic 8-eye smooth leather boot with grooved sides, yellow stitching, and air-cushioned sole.',                    179.99,  45,  3,  5,  'BOT-002', 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76'),
  ('Birkenstock Arizona',          'Two-strap leather sandal with contoured cork-latex footbed and EVA outsole for all-day comfort.',                   99.95,   80,  4,  6,  'SND-001', 'https://images.unsplash.com/photo-1603487742131-4160ec999306'),
  ('Teva Original Universal',      'Adjustable sport sandal with quick-dry webbing straps and shock-absorbing midsole, ideal for outdoor use.',         50.00,   110, 4,  7,  'SND-002', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb9hmfTsfxHcvgRZajiyBgM2xMSFyWuSwcXQ&s'),
  ('Gucci Horsebit Loafer',        'Luxury slip-on leather loafer featuring the iconic gold-tone horsebit hardware and leather sole.',                  890.00,  20,  5,  8,  'LFR-001', 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4'),
  ('Cole Haan Pinch Penny',        'Classic penny loafer in burnished leather with lightweight Grand.OS technology and flexible outsole.',              130.00,  55,  5,  9,  'LFR-002', 'https://images.unsplash.com/photo-1533867617858-e7b97e060509'),
  ('Christian Louboutin Pigalle',  'Iconic pointed-toe stiletto heel in black patent leather with signature red lacquered sole.',                      795.00,  15,  6,  10, 'HEL-001', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2'),
  ('Steve Madden Vala',            'Strappy block heel sandal in nude faux leather, featuring an adjustable ankle strap and cushioned footbed.',        79.95,   70,  6,  11, 'HEL-002', 'https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f'),
  ('Rothy''s The Flat',            'Machine-washable pointed-toe flat knit from recycled plastic bottles, with a flexible rubber outsole.',             145.00,  90,  7,  2,  'FLT-001', 'https://m.media-amazon.com/images/I/71Je6Dp58tL._AC_UY900_.jpg'),
  ('New Balance Fresh Foam 1080',  'Premium everyday running shoe with Fresh Foam X midsole for ultra-cushioned, smooth ride performance.',             164.99,  85,  8,  3,  'ATH-001', 'https://images.unsplash.com/photo-1539185441755-769473a23570'),
  ('Brooks Ghost 16',              'Versatile neutral daily trainer with DNA Loft v2 cushioning and segmented crash pad for smooth transitions.',        139.95,  75,  8,  4,  'ATH-002', 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa'),
  ('Oxford Brogue Dress Shoe',     'Full-grain leather wingtip oxford with intricate brogue detailing, leather lining, and rubber-tipped leather sole.',219.00,  35,  9,  5,  'FRM-001', 'https://www.theroyalepeacock.com/cdn/shop/files/TheRoyalePeacockBlackLeatherWingtipBrogueOxfordShoesforMen-2.jpg?v=1748098928'),
  ('UGG Scuffette II',             'Soft sheepskin slide slipper with suede upper, foam-padded insole, and flexible rubber outsole for indoor comfort.', 89.95,   100, 10, 6,  'SLP-001', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLRvKJRTXwHS4JoSty4QJlx45q4NZKd6q4-g&s');
  `;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: "postgresql://samin-ahmed:12345@localhost:5432/inventory",
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
