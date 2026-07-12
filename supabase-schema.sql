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

-- Insert products
INSERT INTO products (name, name_hebrew, description_hebrew, price, category_id, kashrut_id, is_weight_based, unit, is_available) VALUES
-- Meat products (category 1)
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

-- Chicken products (category 2)
('Chicken Divided', 'עוף מחולק', 'עוף מחולק לחלקים', 33.90, 2, 1, true, 'ק"ג', true),
('Schnitzel', 'שניצל', 'שניצל עוף טרי', 59.90, 2, 1, true, 'ק"ג', true),
('Breast Strips', 'חזה רצועות', 'חזה עוף רצועות', 59.90, 2, 1, true, 'ק"ג', true),
('Ground Breast', 'חזה טחון', 'חזה עוף טחון', 52.90, 2, 1, true, 'ק"ג', true),
('Drumsticks', 'כרעיים', 'כרעי עוף', 45.50, 2, 1, true, 'ק"ג', true),
('Thighs', 'שוקיים', 'שוקי עוף', 46.90, 2, 1, true, 'ק"ג', true),
('Wings', 'כנפיים', 'כנפי עוף', 19.90, 2, 1, true, 'ק"ג', true),

-- Turkey products (category 3)
('Red Turkey', 'הודו אדום', 'הודו אדום טרי', 75.00, 3, 1, true, 'ק"ג', true),
('Ground Turkey', 'הודו טחון', 'הודו טחון טרי', 75.00, 3, 1, true, 'ק"ג', true),
('Turkey Breast', 'חזה הודו', 'חזה הודו דל שומן', 55.90, 3, 1, true, 'ק"ג', true),

-- Frozen products (category 4)
('Beef Burger', 'המבורגר בקר', 'המבורגר בקר טרי', 23.50, 4, 1, false, 'מארז', true),
('American Sausages', 'נקנקיות אמריקאית', 'נקניקיות אמריקאיות', 28.00, 4, 1, false, 'מארז', true),
('Beef Kebab', 'קבב בקר', 'קבב בקר טרי', 23.50, 4, 1, false, 'מארז', true),
('Potato Burekas', 'בורקס תפו"א', 'בורקס תפוחי אדמה', 17.00, 4, 2, false, 'מארז', true),
('Malawach', 'מלווח', 'מלווח יתמני', 17.00, 4, 4, false, 'מארז', true),
('Frozen Peas', 'אפונה קפוא', 'אפונה קפואה', 22.50, 4, 2, false, 'שקית', true),
('Broccoli', 'ברוקולי', 'ברוקולי קפוא', 30.00, 4, 2, false, 'שקית', true),
('Strawberries', 'תותים', 'תותים קפואים', 23.00, 4, 1, false, 'שקית', true),

-- Fish products (category 5)
('Ocean Fish', 'אושן', 'דג אושן טרי', 40.00, 5, 2, false, 'מארז', true),
('Sliced Salmon', 'סלמון פרוס', 'סלמון פרוס טרי', 95.00, 5, 2, false, 'מארז', true),
('Whole Salmon', 'סלמון שלם', 'סלמון שלם טרי', 88.00, 5, 2, true, 'ק"ג', true),
('Ground Carp', 'קרפיון טחון', 'קרפיון טחון טרי', 45.00, 5, 6, true, 'ק"ג', true);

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