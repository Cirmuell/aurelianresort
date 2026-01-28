-- Create profiles table for extended user data
CREATE TABLE public.profiles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  full_name TEXT,
  phone TEXT,
  preferred_locations TEXT[],
  budget_min INTEGER,
  budget_max INTEGER,
  preferred_bedrooms INTEGER[],
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create apartments table
CREATE TABLE public.apartments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  location TEXT NOT NULL,
  address TEXT,
  neighborhood TEXT,
  bedrooms INTEGER NOT NULL DEFAULT 1,
  bathrooms INTEGER NOT NULL DEFAULT 1,
  size_sqft INTEGER,
  price_monthly INTEGER NOT NULL,
  amenities TEXT[],
  images TEXT[],
  floor_plan_url TEXT,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  available BOOLEAN NOT NULL DEFAULT true,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create favorites table
CREATE TABLE public.favorites (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  apartment_id UUID REFERENCES public.apartments(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, apartment_id)
);

-- Create viewing_requests table
CREATE TABLE public.viewing_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  apartment_id UUID REFERENCES public.apartments(id) ON DELETE CASCADE NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create testimonials table
CREATE TABLE public.testimonials (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT,
  avatar_url TEXT,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review TEXT NOT NULL,
  apartment_id UUID REFERENCES public.apartments(id) ON DELETE SET NULL,
  featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apartments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.viewing_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = user_id);

-- Apartments policies (publicly readable)
CREATE POLICY "Anyone can view apartments" ON public.apartments
  FOR SELECT USING (true);

-- Favorites policies
CREATE POLICY "Users can view their own favorites" ON public.favorites
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can add favorites" ON public.favorites
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove their favorites" ON public.favorites
  FOR DELETE USING (auth.uid() = user_id);

-- Viewing requests policies
CREATE POLICY "Users can view their own requests" ON public.viewing_requests
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create viewing requests" ON public.viewing_requests
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own requests" ON public.viewing_requests
  FOR UPDATE USING (auth.uid() = user_id);

-- Testimonials policies (publicly readable)
CREATE POLICY "Anyone can view testimonials" ON public.testimonials
  FOR SELECT USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_apartments_updated_at
  BEFORE UPDATE ON public.apartments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_viewing_requests_updated_at
  BEFORE UPDATE ON public.viewing_requests
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Create function to handle new user profile creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert sample apartments
INSERT INTO public.apartments (title, slug, description, location, address, neighborhood, bedrooms, bathrooms, size_sqft, price_monthly, amenities, images, featured) VALUES
('The Skyline Loft', 'skyline-loft', 'Experience breathtaking city views from this stunning two-bedroom loft featuring floor-to-ceiling windows, exposed brick walls, and modern finishes throughout. The open-concept living space is perfect for entertaining.', 'Downtown, Manhattan', '123 Park Avenue, New York, NY 10017', 'Midtown East', 2, 2, 1200, 4500, ARRAY['Doorman', 'Gym', 'Rooftop Access', 'In-Unit Laundry', 'Central AC', 'Pet Friendly'], ARRAY['/placeholder.svg'], true),
('Nordic Haven', 'nordic-haven', 'A minimalist sanctuary in the heart of Williamsburg. This beautifully designed one-bedroom apartment features Scandinavian-inspired interiors, natural light, and premium appliances.', 'Williamsburg, Brooklyn', '456 Bedford Ave, Brooklyn, NY 11249', 'Williamsburg', 1, 1, 850, 3200, ARRAY['Rooftop Access', 'Bike Storage', 'Package Room', 'Pet Friendly'], ARRAY['/placeholder.svg'], true),
('The Gallery Suite', 'gallery-suite', 'A sophisticated three-bedroom residence in historic SoHo. This luxury apartment features gallery-worthy interiors, chef''s kitchen, and exclusive building amenities.', 'SoHo, Manhattan', '789 Broadway, New York, NY 10003', 'SoHo', 3, 2, 1800, 7800, ARRAY['Concierge', 'Private Terrace', 'Wine Storage', 'Gym', 'Spa', 'Valet Parking'], ARRAY['/placeholder.svg'], true),
('Urban Zen Retreat', 'urban-zen-retreat', 'Find your peace in this serene studio apartment featuring Japanese-inspired design, bamboo flooring, and a private meditation corner.', 'East Village, Manhattan', '321 2nd Ave, New York, NY 10003', 'East Village', 0, 1, 550, 2400, ARRAY['Yoga Studio', 'Garden Access', 'Meditation Room'], ARRAY['/placeholder.svg'], false),
('Brooklyn Heights Classic', 'brooklyn-heights-classic', 'A charming pre-war two-bedroom with original details, high ceilings, and stunning views of the Manhattan skyline.', 'Brooklyn Heights, Brooklyn', '567 Hicks St, Brooklyn, NY 11201', 'Brooklyn Heights', 2, 1, 1100, 3800, ARRAY['Doorman', 'Laundry Room', 'Storage', 'Pet Friendly'], ARRAY['/placeholder.svg'], false),
('Chelsea Art Loft', 'chelsea-art-loft', 'A creative two-bedroom space perfect for artists, featuring natural light, gallery walls, and proximity to Chelsea galleries.', 'Chelsea, Manhattan', '234 W 22nd St, New York, NY 10011', 'Chelsea', 2, 1, 1050, 4200, ARRAY['High Ceilings', 'Natural Light', 'Pet Friendly', 'Bike Storage'], ARRAY['/placeholder.svg'], false);

-- Insert sample testimonials
INSERT INTO public.testimonials (name, location, rating, review, featured) VALUES
('Sarah Mitchell', 'Manhattan', 5, 'Finding my dream apartment through Maison was an absolute pleasure. The team understood exactly what I was looking for and the process was seamless from start to finish.', true),
('James Chen', 'Brooklyn', 5, 'The attention to detail in every apartment listing is remarkable. I appreciated how they matched my lifestyle preferences with the perfect neighborhood.', true),
('Emily Rodriguez', 'SoHo', 4, 'Professional, responsive, and genuinely caring about finding the right fit. My new apartment exceeds all expectations.', true),
('Michael Thompson', 'Williamsburg', 5, 'As a first-time renter in NYC, Maison made what could have been an overwhelming experience actually enjoyable. Highly recommend!', true),
('Amanda Foster', 'Chelsea', 5, 'The virtual tours and detailed neighborhood guides helped me make an informed decision even before visiting in person. Exceptional service.', false);