-- Schema for Mis Recetas

-- Enable precise UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES directly synced with Auth
CREATE TABLE public.profiles (
  id uuid REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  username text UNIQUE,
  full_name text,
  avatar_url text,
  bio text,
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. RECIPES
CREATE TABLE public.recipes (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text,
  image_url text,
  prep_time_mins integer,
  difficulty text CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  servings integer,
  category text CHECK (category IN ('Breakfast', 'Lunch', 'Dinner', 'Dessert')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- 3. INGREDIENTS
CREATE TABLE public.ingredients (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  recipe_id uuid REFERENCES public.recipes(id) ON DELETE CASCADE NOT NULL,
  item text NOT NULL,
  amount text,
  sort_order integer
);

-- 4. INSTRUCTIONS
CREATE TABLE public.instructions (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  recipe_id uuid REFERENCES public.recipes(id) ON DELETE CASCADE NOT NULL,
  step_number integer NOT NULL,
  description text NOT NULL
);

-- 5. COMMENTS
CREATE TABLE public.comments (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  recipe_id uuid REFERENCES public.recipes(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  content text NOT NULL,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 6. VOTES (Ratings)
CREATE TABLE public.votes (
  recipe_id uuid REFERENCES public.recipes(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  rating integer CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  PRIMARY KEY(recipe_id, user_id)
);

-- 7. FAVORITES
CREATE TABLE public.favorites (
  recipe_id uuid REFERENCES public.recipes(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  PRIMARY KEY(recipe_id, user_id)
);

-- 8. FOLLOWERS
CREATE TABLE public.followers (
  follower_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  following_id uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  PRIMARY KEY(follower_id, following_id)
);

-- RLS POLICIES --
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ingredients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instructions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.followers ENABLE ROW LEVEL SECURITY;

-- Exposing basic functionality for public and authenticated
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Recipes are viewable by everyone." ON public.recipes FOR SELECT USING (true);
CREATE POLICY "Users can insert their own recipes." ON public.recipes FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own recipes." ON public.recipes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own recipes." ON public.recipes FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "Ingredients are viewable by everyone." ON public.ingredients FOR SELECT USING (true);
CREATE POLICY "Instructions are viewable by everyone." ON public.instructions FOR SELECT USING (true);

-- Comments are visible universally, inserted by auth, edit/delete by owner
CREATE POLICY "Comments are viewable by everyone." ON public.comments FOR SELECT USING (true);
CREATE POLICY "Authenticated users can insert comments." ON public.comments FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can edit own comments." ON public.comments FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own comments." ON public.comments FOR DELETE USING (auth.uid() = user_id);

-- Votes
CREATE POLICY "Votes are viewable by everyone." ON public.votes FOR SELECT USING (true);
CREATE POLICY "Authenticated users can vote." ON public.votes FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Users can update own vote." ON public.votes FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own vote." ON public.votes FOR DELETE USING (auth.uid() = user_id);

-- Favorites
CREATE POLICY "Favorites are viewable by owner." ON public.favorites FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own favorites." ON public.favorites FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own favorites." ON public.favorites FOR DELETE USING (auth.uid() = user_id);

-- Followers
CREATE POLICY "Followings viewable universally" ON public.followers FOR SELECT USING (true);
CREATE POLICY "Users can insert own follows" ON public.followers FOR INSERT WITH CHECK (auth.uid() = follower_id);
CREATE POLICY "Users can delete own follows" ON public.followers FOR DELETE USING (auth.uid() = follower_id);
