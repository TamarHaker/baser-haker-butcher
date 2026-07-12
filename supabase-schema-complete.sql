-- Enable Row Level Security
-- ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Create categories table
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  name_hebrew VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create kashrut table
CREATE TABLE kashrut (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  name_hebrew VARCHAR(100) NOT NULL,
  symbol VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create products table
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  name_hebrew VARCHAR(200) NOT NULL,
  description TEXT,
  description_hebrew TEXT,
  price DECIMAL(10,2) NOT NULL,
  category_id INTEGER REFERENCES categories(id),
  kashrut_id INTEGER REFERENCES kashrut(id),
  is_weight_based BOOLEAN DEFAULT FALSE,
  unit VARCHAR(20) DEFAULT 'יחידה',
  image_url TEXT,
  is_available BOOLEAN DEFAULT TRUE,
  stock_quantity INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create users table (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(200),
  phone VARCHAR(20),
  address TEXT,
  city VARCHAR(100),
  is_seller BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  delivery_address TEXT,
  delivery_city VARCHAR(100),
  phone VARCHAR(20),
  notes TEXT,
  stripe_payment_intent_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create order_items table
CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES products(id),
  quantity DECIMAL(10,3) NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  seller_notes TEXT,
  is_approved BOOLEAN DEFAULT NULL,
  actual_weight DECIMAL(10,3),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert categories
INSERT INTO categories (name, name_hebrew, description) VALUES
('meat', 'בשר', 'בשר טרי איכותי'),
('chicken', 'עוף', 'עוף טרי ואיכותי'),
('turkey', 'הודו', 'הודו טרי ודל שומן'),
('frozen', 'מוצרי קירור', 'מוצרים קפואים ומקוררים'),
('fish', 'דגים', 'דגים טריים וקפואים');

-- Insert kashrut options
INSERT INTO kashrut (name, name_hebrew, symbol) VALUES
('sharit-israel', 'שארית ישראל', 'ש'),
('badatz', 'בד"ץ העדה החרדית', 'ב'),
('kehilot', 'קהילות', 'ק'),
('rubin', 'רובין', 'ר'),
('neubert', 'נויברט', 'נ'),
('landau', 'לנדאו', 'ל');

-- Insert all products
INSERT INTO products (name, name_hebrew, description_hebrew, price, category_id, kashrut_id, is_weight_based, unit, is_available) VALUES
-- Meat products (category 1 - בשר)
('Entrecote Fingers', 'אנטריקוט אצבעות', 'אנטריקוט איכותי חתוך לאצבעות', 91.00, 1, 1, true, 'ק"ג', true),
('Asado with Bone', 'אסאדו עם עצם', 'אסאדו לצלייה עם עצם', 92.00, 1, 1, true, 'ק"ג', true),
('Corned Beef', 'בשר כבוש - קורנביף', 'בשר כבוש איכותי', 92.00, 1, 1, true, 'ק"ג', true),
('Cholent Meat - Flanken', 'בשר לחמין - פלנקין', 'בשר מיוחד לחמין', 108.00, 1, 1, true, 'ק"ג', true),
('Head Meat', 'בשר ראש', 'בשר ראש איכותי', 160.00, 1, 1, true, 'ק"ג', true),
('Goulash', 'גולש', 'גולש לבישול', 89.00, 1, 1, true, 'ק"ג', true),
('Brisket No.3', 'חזה מס 3 - בריסקט', 'בריסקט איכותי', 89.00, 1, 1, true, 'ק"ג', true),
('Shoulder No.4', 'כתף מס 4', 'כתף בקר מס 4', 92.00, 1, 1, true, 'ק"ג', true),
('Tongue', 'לשון', 'לשון בקר טרי', 125.90, 1, 1, true, 'ק"ג', true),
('Pickled Tongue', 'לשון כבוש', 'לשון כבוש מוכן', 130.00, 1, 1, true, 'ק"ג', true),
('Rib Cover No.7', 'מכסה הצלע מס 7', 'מכסה צלע איכותי', 89.00, 1, 1, true, 'ק"ג', true),
('Eye Steak No.18', 'סטייק עין מס 18', 'סטייק עין איכותי', 125.00, 1, 1, true, 'ק"ג', true),
('Steak with Bone', 'סטייק עם עצם', 'סטייק עם עצם', 130.00, 1, 1, true, 'ק"ג', true),
('Mock Fillet No.6', 'פילה מדומה מס 6', 'פילה מדומה איכותי', 130.00, 1, 1, true, 'ק"ג', true),
('Pepper Steak', 'פפר סטייק', 'פפר סטייק מתובל', 102.00, 1, 1, true, 'ק"ג', true),
('Neck No.10', 'צוואר מס 10', 'צוואר בקר מס 10', 89.00, 1, 1, true, 'ק"ג', true),
('Shoulder Roast No.5', 'צלי כתף מס 5', 'צלי כתף איכותי', 132.00, 1, 1, true, 'ק"ג', true),
('Ribs No.2', 'צלעות מס 2', 'צלעות בקר מס 2', 89.00, 1, 1, true, 'ק"ג', true),
('Muscle No.8', 'שריר מס 8', 'שריר בקר מס 8', 101.00, 1, 1, true, 'ק"ג', true),
('Small Muscle No.8A', 'שריר קטן מס 8א', 'שריר קטן מס 8א', 132.00, 1, 1, true, 'ק"ג', true),

-- Chicken products (category 2 - עוף)
('Chicken Divided', 'עוף מחולק', 'עוף מחולק לחלקים', 33.90, 2, 1, true, 'ק"ג', true),
('Chicken Divided to Portions', 'עוף מחולק לפרגיות', 'עוף מחולק לפרגיות', 35.90, 2, 1, true, 'ק"ג', true),
('Schnitzel', 'שניצל', 'שניצל עוף טרי', 59.90, 2, 1, true, 'ק"ג', true),
('Breast Strips Chinese', 'חזה רצועות/ סיני', 'חזה עוף רצועות', 59.90, 2, 1, true, 'ק"ג', true),
('Ground Breast', 'חזה טחון', 'חזה עוף טחון', 52.90, 2, 1, true, 'ק"ג', true),
('Breast Cubes', 'חזה קוביות', 'חזה עוף קוביות', 59.90, 2, 1, true, 'ק"ג', true),
('Drumsticks', 'כרעיים', 'כרעי עוף', 45.50, 2, 1, true, 'ק"ג', true),
('Thighs', 'שוקיים', 'שוקי עוף', 46.90, 2, 1, true, 'ק"ג', true),
('Chicken Legs', 'ירכיים', 'ירכי עוף', 45.50, 2, 1, true, 'ק"ג', true),
('Wings', 'כנפיים', 'כנפי עוף', 19.90, 2, 1, true, 'ק"ג', true),
('Bones', 'עצמות', 'עצמות עוף למרק', 5.00, 2, 1, true, 'ק"ג', true),
('Necks', 'גרונות', 'גרונות עוף', 9.00, 2, 1, true, 'ק"ג', true),
('Cornish Hen', 'פרגיות', 'פרגיות שלמות', 97.00, 2, 1, true, 'ק"ג', true),
('Chicken Divided Badatz', 'עוף מחולק בד"ץ', 'עוף מחולק בהשגחת בד"ץ', 40.90, 2, 2, true, 'ק"ג', true),

-- Turkey products (category 3 - הודו)
('Red Turkey', 'הודו אדום', 'הודו אדום טרי', 75.00, 3, 1, true, 'ק"ג', true),
('Ground Turkey', 'הודו טחון', 'הודו טחון טרי', 75.00, 3, 1, true, 'ק"ג', true),
('Turkey Breast', 'חזה הודו', 'חזה הודו דל שומן', 55.90, 3, 1, true, 'ק"ג', true),
('Turkey Shawarma', 'שווארמה הודו', 'שווארמה הודו מתובלת', 80.00, 3, 1, true, 'ק"ג', true),
('Turkey Necks', 'גרונות הודו', 'גרונות הודו', 44.90, 3, 1, true, 'ק"ג', true),

-- Frozen/Processed products (category 4 - מוצרי קירור)
('Cholent Goulash Pack', 'גולש לחמין מארז', 'גולש מארז לחמין', 89.90, 4, 1, false, 'מארז', true),
('Tendons', 'גידים', 'גידים לבישול', 59.90, 4, 1, false, 'מארז', true),
('Beef Burger', 'המבורגר בקר', 'המבורגר בקר טרי', 23.50, 4, 1, false, 'מארז', true),
('American Sausages', 'נקנקיות אמריקאית', 'נקניקיות אמריקאיות', 28.00, 4, 1, false, 'מארז', true),
('Extra Sausages', 'נקנקיות אקסטרא', 'נקניקיות אקסטרא', 16.00, 4, 1, false, 'מארז', true),
('Merguez Sausages', 'נקנקיות מרגז', 'נקניקיות מרגז חריפות', 24.00, 4, 1, false, 'מארז', true),
('Knee Bones', 'עצמות ברך', 'עצמות ברך למרק', 45.00, 4, 1, false, 'מארז', true),
('Soup Bones', 'עצמות לחמין ולמרק', 'עצמות למרק וחמין', 30.00, 4, 1, false, 'מארז', true),
('Marrow Bones', 'עצמות מח', 'עצמות מח איכותיות', 52.00, 4, 1, false, 'מארז', true),
('Beef Kebab', 'קבב בקר', 'קבב בקר טרי', 23.50, 4, 1, false, 'מארז', true),
('Cold Sausage', 'קישקע הקר', 'קישקע הקר מוכנה', 36.00, 4, 1, false, 'מארז', true),
('Spiced Beef Roll', 'רולדה בקר מתובלת', 'רולדה בקר מתובלת', 83.00, 4, 1, false, 'מארז', true),
('Spiced Chicken Roll', 'רולדה עוף מתובלת', 'רולדה עוף מתובלת', 44.90, 4, 1, false, 'מארז', true),
('Spiced Shawarma Roll', 'רולדה שווארמה מתובלת', 'רולדה שווארמה מתובלת', 70.00, 4, 1, false, 'מארז', true),

-- Additional frozen products
('Potato Burekas', 'בורקס תפו"א', 'בורקס תפוחי אדמה', 17.00, 4, 2, false, 'מארז', true),
('Phyllo Dough', 'בצק עלים', 'בצק עלים קפוא', 16.90, 4, 2, false, 'מארז', true),
('Frozen Turkey Necks - Glatt Chicken', 'גרונות הודויות קפוא - גלאט עוף', 'גרונות הודו קפואים', 40.00, 4, 2, false, 'מארז', true),
('Turkey Wings - Glatt Chicken', 'כנף הודיות – גלאט עוף', 'כנפי הודו', 20.50, 4, 2, false, 'מארז', true),
('Malawach', 'מלווח', 'מלווח יתמני', 17.00, 4, 4, false, 'מארז', true),
('Beef Sausages - Hafetz Chaim', 'נקניקיות בקר - חפץ חיים', 'נקניקיות בקר כשרות', 36.00, 4, 4, false, 'מארז', true),
('Hungarian Sausages - Hafetz Chaim', 'נקניקיות הונגרי - חפץ חיים', 'נקניקיות הונגריות', 36.00, 4, 4, false, 'מארז', true),
('Merguez Sausages - Hafetz Chaim', 'נקניקיות מרגז - חפץ חיים', 'נקניקיות מרגז', 26.90, 4, 4, false, 'מארז', true),
('Pepperoni Sausages - Hafetz Chaim', 'נקניקיות פפרוני - חפץ חיים', 'נקניקיות פפרוני', 36.00, 4, 4, false, 'מארז', true),
('Chorizo Sausages - Hafetz Chaim', 'נקניקיות צ''וריסוס - חפץ חיים', 'נקניקיות צ''וריסוס', 31.50, 4, 4, false, 'מארז', true),
('Veal Knackwurst - Hafetz Chaim', 'נקניקיות קנקרס עגל- חפץ חיים', 'נקניקיות קנקרס עגל', 31.50, 4, 4, false, 'מארז', true),
('Krantz Sausages - Hafetz Chaim', 'נקניקיות קראנץ - חפץ חיים', 'נקניקיות קראנץ', 36.00, 4, 4, false, 'מארז', true),
('Frozen Turkey Gizzards - Glatt Chicken', 'קורקבן הודו קפוא - גלאט עוף', 'קורקבני הודו קפואים', 31.50, 4, 2, false, 'מארז', true),
('Frozen Chicken Gizzards - Glatt Chicken', 'קורקבן עוף קפוא - גלאט עוף', 'קורקבני עוף קפואים', 25.50, 4, 2, false, 'מארז', true),
('Kishke Hafetz Chaim', 'קישקע חפץ חיים', 'קישקע כשרה', 19.50, 4, 4, false, 'מארז', true),
('Frozen Kishke Kosher LePat - Glatt Chicken', 'קישקע כשל"פ קפוא- גלאט עוף', 'קישקע כשר לפסח', 22.00, 4, 2, false, 'מארז', true),
('Parve Kishke', 'קישקע פרווה', 'קישקע פרווה', 20.00, 4, 1, false, 'מארז', true),
('Frozen Kishke - Glatt Chicken', 'קישקע קפוא- גלאט עוף', 'קישקע קפוא', 16.00, 4, 2, false, 'מארז', true),
('Kreplach', 'קרפלך', 'קרפלך ביתי', 23.00, 4, 2, true, 'ק"ג', true),
('Turkey Leg - Glatt Chicken', 'רגל הודו-גלאט עוף', 'רגלי הודו', 24.00, 4, 2, false, 'מארז', true),
('Turkey Roll in Net - Badatz', 'רולדה הודו ברשת-בד"ץ', 'רולדת הודו ברשת', 62.00, 4, 2, false, 'מארז', true),
('Processed Turkey Roll - Badatz', 'רולדה הודו מעובד-בד"ץ', 'רולדת הודו מעובדת', 62.00, 4, 2, false, 'מארז', true),
('Frozen Turkey Thighs - Glatt Chicken', 'שוקיים הודיות קפוא - גלאט עוף', 'שוקי הודו קפואים', 37.00, 4, 2, false, 'מארז', true),
('Fresh Herbs Mix', 'שמיר קצוץ, פטרוזיליה קצוצה, בזיליקום קצוץ, שום כתוש, כוסברה קצוצה --- (בגן)', 'תערובת עשבי תיבול טריים', 13.50, 4, 2, false, 'מארז', true),
('Real Schnitzel Glatt Chicken', 'שניצל אמיתי גלאט עוף', 'שניצל אמיתי', 51.00, 4, 2, false, 'מארז', true),
('American Schnitzel Glatt Chicken', 'שניצל אמרקאי גלאט עוף', 'שניצל אמריקאי', 27.00, 4, 2, false, 'מארז', true),

-- Additional processed items
('Chazeret - Aldag', 'חזרת – אלדג', 'חזרת טרייה', 17.50, 4, 2, false, 'מארז', true),
('Liver 200g - Glatt Chicken', 'כבד 200 גרם – גלאט עוף', 'כבד עוף 200 גרם', 36.90, 4, 2, false, 'חבילה', true),
('Cold Liver Neubert', 'כבד הקר נויבירט', 'כבד קר נויברט', 130.00, 4, 5, true, 'ק"ג', true),
('Cold Liver Sharit', 'כבד הקר שארית', 'כבד קר שארית ישראל', 140.00, 4, 1, true, 'ק"ג', true),
('Pastrami Navel - Hafetz Chaim', 'נבל פסטרמי – חפץ חיים', 'נבל פסטרמי', 140.50, 4, 4, true, 'ק"ג', true),
('Chicago Navel - Hafetz Chaim', 'נבל שיקאגו – חפץ חיים', 'נבל שיקאגו', 140.50, 4, 4, true, 'ק"ג', true),
('Smoked Tea Sausage - Glatt Chicken', 'נקניק תה מעושן – גלאט עוף', 'נקניק תה מעושן', 33.00, 4, 2, false, 'מארז', true),
('Beef Salami 250g - Hafetz Chaim', 'סלמי בקר 250 גר'' – חפץ חיים', 'סלמי בקר 250 גרם', 35.50, 4, 4, false, 'מארז', true),
('Beef Salami 400g - Hafetz Chaim', 'סלמי בקר 400 גר'' – חפץ חיים', 'סלמי בקר 400 גרם', 48.00, 4, 4, false, 'מארז', true),
('Refined Pastrami - Glatt Chicken', 'פסטרמה מעודנת - גלאט עוף', 'פסטרמה מעודנת', 25.50, 4, 2, false, 'מארז', true),
('Romanian Pastrami - Glatt Chicken', 'פסטרמה רומנית – גלאט עוף', 'פסטרמה רומנית', 37.90, 4, 2, false, 'מארז', true),
('Beef Pastrami 250g - Hafetz Chaim', 'פסטרמי בקר 250 גר'' - חפץ חיים', 'פסטרמי בקר 250 גרם', 46.00, 4, 4, false, 'מארז', true),
('Smoked Shoulder Pastrami 250g - Hafetz Chaim', 'פסטרמי כתף מעושן 250 גר'' - חפץ חיים', 'פסטרמי כתף מעושן', 46.00, 4, 4, false, 'מארז', true),
('Peppered Shoulder Pastrami 250g - Hafetz Chaim', 'פסטרמי כתף מפולפל 250 גר'' - חפץ חיים', 'פסטרמי כתף מפולפל', 46.00, 4, 4, false, 'מארז', true),
('Corned Beef Pastrami 250g - Hafetz Chaim', 'פסטרמי קורנביף 250 גר'' - חפץ חיים', 'פסטרמי קורנביף', 46.00, 4, 4, false, 'מארז', true),
('Smoked Corned Beef Pastrami 250g - Hafetz Chaim', 'פסטרמי קורנביף מעושן 250 גר'' - חפץ חיים', 'פסטרמי קורנביף מעושן', 46.00, 4, 4, false, 'מארז', true),
('Roast Beef Pastrami 250g - Hafetz Chaim', 'פסטרמי רוסטביף 250 גר'' - חפץ חיים', 'פסטרמי רוסטביף', 46.00, 4, 4, false, 'מארז', true),
('Crushed Garlic - Aldag', 'שום כתוש – אלדג', 'שום כתוש טרי', 17.50, 4, 2, false, 'מארז', true),

-- Frozen fruits and vegetables
('Blueberries 2kg', 'אוכמניות 2 קילו', 'אוכמניות קפואות 2 ק"ג', 77.00, 4, 1, false, 'שקית', true),
('Pineapple 500g', 'אננס 500 גרם', 'אננס קפוא 500 גרם', 13.00, 4, 1, false, 'שקית', true),
('Pineapple 600g', 'אננס 600 גרם', 'אננס קפוא 600 גרם', 14.90, 4, 1, false, 'שקית', true),
('Peas and Carrots 1.5kg', 'אפונה וגזר קפוא 1.5', 'אפונה וגזר קפואים', 22.00, 4, 2, false, 'שקית', true),
('Fine Peas', 'אפונה עדינה', 'אפונה עדינה קפואה', 15.00, 4, 2, false, 'שקית', true),
('Frozen Peas 1.5kg', 'אפונה קפוא 1.5', 'אפונה קפואה 1.5 ק"ג', 22.50, 4, 2, false, 'שקית', true),
('Baseball Potatoes', 'ביסבול-תפוגן', 'תפוחי אדמה ביסבול', 20.50, 4, 2, false, 'שקית', true),
('Broccoli Bodek 900g', 'ברוקולי בודק 900 גרם', 'ברוקולי בודק 900 גרם', 37.00, 4, 1, false, 'שקית', true),
('Broccoli Tzafrai', 'ברוקולי צפראי', 'ברוקולי צפראי', 30.00, 4, 6, false, 'שקית', true),
('Broccoli Bagan', 'ברוקולי-בגן', 'ברוקולי בגן', 30.00, 4, 2, false, 'שקית', true),
('Broccoli Bodek 600g', 'ברוקולי-בודק 600', 'ברוקולי בודק 600 גרם', 30.00, 4, 1, false, 'שקית', true),
('Baby Carrots', 'גזר גמדי', 'גזר גמדי קפוא', 12.00, 4, 2, false, 'שקית', true),
('Mashed Potato Balls', 'גלגולי פירה (לטקס)', 'גלגולי פירה קפואים', 52.00, 4, 2, false, 'שקית', true),
('Latkes', 'לטקס', 'לטקס קפואים', 27.90, 4, 2, false, 'שקית', true),
('Cauliflower Bagan', 'כרובית בגן', 'כרובית בגן', 29.00, 4, 2, false, 'שקית', true),
('Cauliflower Bodek', 'כרובית בודק', 'כרובית בודק', 31.00, 4, 1, false, 'שקית', true),
('Cauliflower Tzafrai', 'כרובית צפראי', 'כרובית צפראי', 27.90, 4, 6, false, 'שקית', true),
('Mango 250g', 'מנגו 250 גרם', 'מנגו קפוא 250 גרם', 11.00, 4, 1, false, 'שקית', true),
('Mango 600g', 'מנגו 600 גרם', 'מנגו קפוא 600 גרם', 14.90, 4, 1, false, 'שקית', true),
('Mango 1kg', 'מנגו קילו', 'מנגו קפוא קילו', 19.90, 4, 1, false, 'שקית', true),
('Tivall Sausages', 'נקניקיות טבעול', 'נקניקיות טבעול', 42.90, 4, 2, false, 'מארז', true),
('Passion Fruit 500g', 'פסיפלורה 500 גרם', 'פסיפלורה קפואה', 14.00, 4, 1, false, 'שקית', true),
('American Style Chips', 'צ''יפס בסגנון אמריקאי', 'צ''יפס אמריקאי קפוא', 23.90, 4, 2, false, 'שקית', true),
('Zig Zag Style Chips', 'צ''יפס בסגנון זיג זג', 'צ''יפס זיג זג קפוא', 23.90, 4, 2, false, 'שקית', true),
('Fried Chips', 'צ''יפס טוגן', 'צ''יפס טוגן קפוא', 33.00, 4, 2, false, 'שקית', true),
('Family Chips', 'ציפס משפחתי', 'ציפס משפחתי קפוא', 23.90, 4, 2, false, 'שקית', true),
('Tivall Schnitzel', 'שניצל טבעול', 'שניצל טבעול', 42.90, 4, 2, false, 'מארז', true),
('Cut Green Beans 800g', 'שעועית חתוכה 800 גרם', 'שעועית ירוקה חתוכה', 12.00, 4, 2, false, 'שקית', true),
('Cut Green Beans', 'שעועית חתוכה ירוקה', 'שעועית ירוקה חתוכה', 22.50, 4, 2, false, 'שקית', true),
('Fine Green Beans', 'שעועית עדינה', 'שעועית ירוקה עדינה', 15.00, 4, 2, false, 'שקית', true),
('Whole Green Beans 800g', 'שעועית שלמה 800 גרם', 'שעועית ירוקה שלמה', 12.00, 4, 2, false, 'שקית', true),
('Strawberries 2kg', 'תות 2 קילו', 'תותים קפואים 2 ק"ג', 74.00, 4, 1, false, 'שקית', true),
('Strawberries 600g', 'תות 600 גרם', 'תותים קפואים 600 גרם', 15.00, 4, 1, false, 'שקית', true),
('Strawberries Bagan', 'תות בגן', 'תותים בגן', 23.00, 4, 2, false, 'שקית', true),
('Frozen Corn', 'תירס קפוא', 'תירס קפוא', 22.50, 4, 2, false, 'שקית', true),
('Seasonal Vegetable Mix', 'תערובת ירקות העונה', 'תערובת ירקות העונה', 22.50, 4, 2, false, 'שקית', true),
('California Mix', 'תערובת קליפורניה', 'תערובת קליפורניה', 29.00, 4, 2, false, 'שקית', true),

-- Fish products (category 5 - דגים)
('Ocean Fish', 'אושן', 'דג אושן טרי', 40.00, 5, 2, false, 'מארז', true),
('Ocean Sticks Nuggets Fillet', 'אושן סטיקס / נאגטס / פילה', 'מוצרי אושן מגוונים', 33.50, 5, 2, false, 'מארז', true),
('Sliced Halibut - Rosners', 'הליבוט פרוס – רוזנרס', 'הליבוט פרוס איכותי', 92.50, 5, 2, false, 'מארז', true),
('Light Tuna without Skin - Rosners', 'טונה בהירה ללא עור – רוזנרס', 'טונה בהירה ללא עור', 64.90, 5, 2, false, 'מארז', true),
('Dark Tuna - Rosners', 'טונה כהה – רוזנרס', 'טונה כהה איכותית', 54.90, 5, 2, false, 'מארז', true),
('Musht without Skin 5-7', 'מושט ללא עור 5-7', 'מושט ללא עור', 39.50, 5, 2, false, 'מארז', true),
('Musht without Skin Badatz - Rosners', 'מושט ללא עור בדץ - רוזנרס', 'מושט ללא עור בהשגחת בד"ץ', 43.00, 5, 2, false, 'מארז', true),
('Musht without Skin Kehilot - Rosners', 'מושט ללא עור קהילות - רוזנרס', 'מושט ללא עור קהילות', 43.00, 5, 3, false, 'מארז', true),
('Musht with Skin 5-7', 'מושט עם עור 5-7', 'מושט עם עור', 24.90, 5, 2, false, 'מארז', true),
('Nile Princess - Rosners', 'נסיכת הנילוס - רוזנרס', 'נסיכת הנילוס איכותית', 64.90, 5, 2, false, 'מארז', true),
('Sliced Salmon', 'סלמון פרוס', 'סלמון פרוס טרי', 95.00, 5, 2, false, 'מארז', true),
('Whole Salmon', 'סלמון שלם', 'סלמון שלם טרי', 88.00, 5, 2, true, 'ק"ג', true),
('Ground Carp', 'קרפיון טחון', 'קרפיון טחון טרי', 45.00, 5, 6, true, 'ק"ג', true),
('Fish Roll Galilee - Freund', 'רולדה גלילת דג – פרוינד', 'רולדת דג גלילית', 47.50, 5, 2, false, 'מארז', true),
('Hungarian Fish Roll - Glatt Chicken', 'רולדה דג הונגרי – גלאט עוף', 'רולדת דג הונגרית', 27.50, 5, 2, false, 'מארז', true),
('Whitefish Roll - Freund', 'רולדה דג וויט פיש – פרוינד', 'רולדת דג לבן', 41.50, 5, 2, false, 'מארז', true),
('Jerusalem Fish Roll - Glatt Chicken', 'רולדה דג ירושלמי – גלאט עוף', 'רולדת דג ירושלמית', 27.50, 5, 2, false, 'מארז', true);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE kashrut ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Public read access for categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read access for kashrut" ON kashrut FOR SELECT USING (true);
CREATE POLICY "Public read access for products" ON products FOR SELECT USING (true);

-- Create policies for authenticated users
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create orders" ON orders FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Sellers can view all orders" ON orders FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_seller = true)
);
CREATE POLICY "Sellers can update orders" ON orders FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_seller = true)
);

CREATE POLICY "Users can view own order items" ON order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM orders WHERE id = order_id AND user_id = auth.uid())
);
CREATE POLICY "Users can create order items" ON order_items FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM orders WHERE id = order_id AND user_id = auth.uid())
);
CREATE POLICY "Sellers can view all order items" ON order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_seller = true)
);
CREATE POLICY "Sellers can update order items" ON order_items FOR UPDATE USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND is_seller = true)
);

-- Create function to handle user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger for new user registration
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();