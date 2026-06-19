-- Create database
CREATE DATABASE IF NOT EXISTS studentstay_db;
USE studentstay_db;

-- Drop tables if they exist
DROP TABLE IF EXISTS interested_users;
DROP TABLE IF EXISTS property_amenities;
DROP TABLE IF EXISTS amenities;
DROP TABLE IF EXISTS properties;
DROP TABLE IF EXISTS users;

-- 1. Create users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Create properties table
CREATE TABLE properties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    gender ENUM('Boys', 'Girls', 'Unisex') NOT NULL,
    rating DECIMAL(2, 1) DEFAULT 4.0,
    description TEXT NOT NULL,
    image VARCHAR(255) NOT NULL, -- Main image URL
    images TEXT, -- JSON array of additional gallery image URLs
    available INT DEFAULT 1, -- 1 for available, 0 for occupied
    contact_phone VARCHAR(20) DEFAULT '+91 98765 43210',
    contact_email VARCHAR(100) DEFAULT 'owner@studentstay.com',
    address VARCHAR(255) DEFAULT 'Not Specified',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Create amenities table
CREATE TABLE amenities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Create property_amenities table
CREATE TABLE property_amenities (
    property_id INT NOT NULL,
    amenity_id INT NOT NULL,
    PRIMARY KEY (property_id, amenity_id),
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE,
    FOREIGN KEY (amenity_id) REFERENCES amenities(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Create interested_users table
CREATE TABLE interested_users (
    user_id INT NOT NULL,
    property_id INT NOT NULL,
    PRIMARY KEY (user_id, property_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insert Amenities
INSERT INTO amenities (name) VALUES 
('High-Speed Wi-Fi'),
('Air Conditioning (AC)'),
('Attached Washroom'),
('3 Meals Daily (Veg/Non-Veg)'),
('24/7 Security & CCTV'),
('Washing Machine & Laundry'),
('Gym Access'),
('Power Backup'),
('Housekeeping'),
('Recreational Lounge');

-- Insert Properties
-- Property 1
INSERT INTO properties (name, city, price, gender, rating, description, image, images, available, contact_phone, contact_email, address) VALUES
('Stanza Living Montreal House', 'Bangalore', 12500.00, 'Boys', 4.5, 
'Located in the heart of Koramangala, Montreal House by Stanza Living offers premium rooms designed for students. The property features modern infrastructure, fully furnished rooms, study desks, and high security. Located just 10 minutes from Christ University.',
'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
'["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"]',
1, '+91 99991 23456', 'montreal@stanzaliving.com', 'Plot 42, 4th Block, Koramangala, Bangalore');

-- Property 2
INSERT INTO properties (name, city, price, gender, rating, description, image, images, available, contact_phone, contact_email, address) VALUES
('Zolo Ivy Premium PG', 'Bangalore', 9500.00, 'Girls', 4.2, 
'Zolo Ivy is a clean, secured, and spacious girls-only hostel in Electronic City. Perfect for students studying in nearby colleges or young professionals. Offers high-speed internet, hygienic meals, and daily housekeeping.',
'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80',
'["https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80"]',
1, '+91 88882 34567', 'ivy@zolostays.com', 'Zolo Ivy House, Phase 1, Electronic City, Bangalore');

-- Property 3
INSERT INTO properties (name, city, price, gender, rating, description, image, images, available, contact_phone, contact_email, address) VALUES
('Saraswati Student Co-Living', 'Mumbai', 18000.00, 'Unisex', 4.8, 
'A luxury unisex co-living space in Vile Parle West, Mumbai. Very close to NMIMS, Mithibai College, and DJ Sanghvi. Offers a vibrant student community, common gaming lounge, library, gymnasium, and double-sharing luxury rooms.',
'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80',
'["https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80"]',
1, '+91 77773 45678', 'saraswati@colive.com', 'Saraswati Tower, SV Road, Vile Parle West, Mumbai');

-- Property 4
INSERT INTO properties (name, city, price, gender, rating, description, image, images, available, contact_phone, contact_email, address) VALUES
('NestAway Elite PG', 'Delhi', 7000.00, 'Boys', 3.9, 
'Affordable and peaceful PG for boys near North Campus, Delhi University (GTB Nagar). Standard double and triple sharing options. Standard amenities include Wi-Fi, water cooler, study room, and home-style North Indian meals.',
'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=600&q=80',
'["https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80"]',
1, '+91 66664 56789', 'delhielite@nestaway.com', 'House 14, Hudson Lane, GTB Nagar, Delhi');

-- Property 5
INSERT INTO properties (name, city, price, gender, rating, description, image, images, available, contact_phone, contact_email, address) VALUES
('CoHo Girls Executive Hostel', 'Delhi', 14000.00, 'Girls', 4.6, 
'Premium, luxury-furnished PG for girls in Satya Niketan (South Campus). Featuring high security, biometric entrance, air-conditioned rooms, attached washroom, smart TV, laundry, and daily healthy meals.',
'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80',
'["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80"]',
1, '+91 55555 67890', 'cohogirls@coho.in', 'Building 182, Satya Niketan, Near South Campus Metro, Delhi');

-- Property 6
INSERT INTO properties (name, city, price, gender, rating, description, image, images, available, contact_phone, contact_email, address) VALUES
('Laxmi Villa PG', 'Pune', 8500.00, 'Unisex', 4.1, 
'Located in Viman Nagar, Pune, near Symbiosis International University. Laxmi Villa offers a balance of comfort and budget. Separated wings for boys and girls, common dining area, Wi-Fi, and 24-hour security.',
'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=600&q=80',
'["https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80"]',
1, '+91 44446 78901', 'laxmivilla@pune-pg.com', 'Laxmi Road, Viman Nagar, Pune');

-- Property 7
INSERT INTO properties (name, city, price, gender, rating, description, image, images, available, contact_phone, contact_email, address) VALUES
('Symphony Co-Living Space', 'Pune', 11000.00, 'Girls', 4.4, 
'Symphony is a modern, stylish co-living space designed exclusively for female students and researchers in Kothrud, Pune. Close to MIT WPU. Featuring study rooms, library area, high-speed Wi-Fi, dynamic power backup, laundry, and delicious food.',
'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
'["https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=600&q=80"]',
1, '+91 33337 89012', 'symphony@coliving.com', 'Symphony House, Rambaug Colony, Kothrud, Pune');

-- Property 8
INSERT INTO properties (name, city, price, gender, rating, description, image, images, available, contact_phone, contact_email, address) VALUES
('Hostel One Residency', 'Mumbai', 22000.00, 'Boys', 4.7, 
'Premium, luxury-grade PG for boys in Powai, Mumbai. Within walking distance of IIT Bombay. This luxury property offers single occupancy options, daily cleaning, laundry, Xbox lounge, catered hot buffet meals, fully air-conditioned rooms, and state-of-the-art security systems.',
'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
'["https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80", "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"]',
1, '+91 22228 90123', 'powai@hostelone.com', 'Elite Towers, Powai Vihar Road, Powai, Mumbai');

-- Link Property Amenities (Mock relationships)
-- Property 1 (Montreal House: Wi-Fi, AC, Attached Washroom, Food, Security, Laundry, Power Backup)
INSERT INTO property_amenities (property_id, amenity_id) VALUES
(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (1, 6), (1, 8);

-- Property 2 (Zolo Ivy: Wi-Fi, Washroom, Food, Security, Laundry, Housekeeping)
INSERT INTO property_amenities (property_id, amenity_id) VALUES
(2, 1), (2, 3), (2, 4), (2, 5), (2, 6), (2, 9);

-- Property 3 (Saraswati: Wi-Fi, AC, Washroom, Food, Security, Laundry, Gym, Backup, Housekeeping, Lounge)
INSERT INTO property_amenities (property_id, amenity_id) VALUES
(3, 1), (3, 2), (3, 3), (3, 4), (3, 5), (3, 6), (3, 7), (3, 8), (3, 9), (3, 10);

-- Property 4 (NestAway Elite: Wi-Fi, Washroom, Food, Security)
INSERT INTO property_amenities (property_id, amenity_id) VALUES
(4, 1), (4, 3), (4, 4), (4, 5);

-- Property 5 (CoHo Girls: Wi-Fi, AC, Washroom, Food, Security, Laundry, Housekeeping)
INSERT INTO property_amenities (property_id, amenity_id) VALUES
(5, 1), (5, 2), (5, 3), (5, 4), (5, 5), (5, 6), (5, 9);

-- Property 6 (Laxmi Villa: Wi-Fi, Washroom, Food, Security, Housekeeping)
INSERT INTO property_amenities (property_id, amenity_id) VALUES
(6, 1), (6, 3), (6, 4), (6, 5), (6, 9);

-- Property 7 (Symphony Girls: Wi-Fi, Washroom, Food, Security, Laundry, Backup, Housekeeping, Lounge)
INSERT INTO property_amenities (property_id, amenity_id) VALUES
(7, 1), (7, 3), (7, 4), (7, 5), (7, 6), (7, 8), (7, 9), (7, 10);

-- Property 8 (Hostel One Powai: Wi-Fi, AC, Washroom, Food, Security, Laundry, Gym, Backup, Housekeeping, Lounge)
INSERT INTO property_amenities (property_id, amenity_id) VALUES
(8, 1), (8, 2), (8, 3), (8, 4), (8, 5), (8, 6), (8, 7), (8, 8), (8, 9), (8, 10);
