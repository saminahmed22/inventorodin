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
  category_name        VARCHAR(255),
  category_image_link  VARCHAR(255)
);

INSERT INTO categories (category_name, category_image_link)
VALUES
  ('Uncategorized','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Sneakers','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Boots','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Sandals','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Loafers','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Heels','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Flats','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Athletic','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Formal','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Slippers','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp'),
  ('Outdoor','https://png.pngtree.com/png-vector/20260508/ourmid/pngtree-brown-leather-loafer-shoe-with-stitching-details-png-image_19248320.webp');


-- Creates and populates products table

CREATE TABLE IF NOT EXISTS products (
  product_id    INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  product_name          VARCHAR(255),
  product_description   VARCHAR(255) DEFAULT 'No description was provided',
  price         NUMERIC(5, 2),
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
  ('Air Runner Pro',       'Lightweight running shoe with air cushioning',     89.99,  120, 8,  4,  'ARR-PRO-001',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Urban Glide Sneaker',  'Casual everyday sneaker with memory foam insole',  64.99,  200, 2,  9,  'URB-GLD-002',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Trail Blazer Boot',    'Waterproof hiking boot with rugged outsole',       119.99, 85,  11, 2,  'TRL-BLZ-003',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Classic Loafer',       'Smooth leather loafer for office and casual wear', 74.99,  60,  5,  6,  'CLS-LOF-004',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Strappy Sandal',       'Open-toe sandal with adjustable ankle strap',      39.99,  150, 4,  10, 'STP-SND-005',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Executive Oxford',     'Premium leather oxford for formal occasions',       134.99, 45,  9,  3,  'EXC-OXF-006',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Cozy Slipper',         'Plush indoor slipper with non-slip sole',          24.99,  300, 10, 7,  'COZ-SLP-007',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Sport Flex',           'High-performance athletic shoe for training',       99.99,  175, 8,  5,  'SPT-FLX-008',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Boho Flat',            'Lightweight woven flat with cushioned footbed',     44.99,  130, 7,  11, 'BOH-FLT-009',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Summit High Boot',     'Insulated winter boot for extreme cold weather',   154.99, 55,  3,  8,  'SMT-HGB-010',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Retro Court',          'Vintage-style court sneaker with rubber sole',      79.99,  95,  2,  1,  'RTC-CRT-011',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Kitten Heel',          'Elegant low heel perfect for all-day wear',         84.99,  70,  6,  4,  'KTN-HEL-012',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Beach Walker Sandal',  'Durable flip-flop with contoured arch support',    19.99,  400, 4,  7,  'BCH-WLK-013',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Moccasin Loafer',      'Soft suede moccasin with hand-stitched detailing', 69.99,  80,  5,  10, 'MOC-LOF-014',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png'),
  ('Outdoor Trekker',      'All-terrain shoe with breathable mesh upper',       109.99, 65,  11, 6,  'OUT-TRK-015',  'https://png.pngtree.com/png-vector/20230501/ourmid/pngtree-sneakers-running-shoes-bright-colors-png-image_7078169.png');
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
