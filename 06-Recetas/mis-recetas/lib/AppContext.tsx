"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

// Types
export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
};

export type Recipe = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  prepTime: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  servings: number;
  ingredients: { item: string; amount: string }[];
  instructions: string[];
  author: {
    id: string;
    name: string;
    avatar: string;
  };
};

type AppContextType = {
  user: User | null;
  recipes: Recipe[];
  favorites: string[]; // array of recipe IDs
  login: (email: string) => void;
  logout: () => void;
  toggleFavorite: (recipeId: string) => void;
  addRecipe: (recipe: Recipe) => void;
  deleteRecipe: (recipeId: string) => void;
};

// Initial Mock Data
const MOCK_RECIPES: Recipe[] = [
  {
    id: "r1",
    title: "Saffron Infused Wild Mushroom Risotto",
    description: "A rich, creamy, and deeply savory dish that brings the magic of the forest to your plate. Using diverse wild mushrooms gives this risotto a robust character.",
    imageUrl: "https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=1200&auto=format&fit=crop",
    prepTime: "45 mins",
    difficulty: "Intermediate",
    servings: 4,
    ingredients: [
      { item: "Arborio Rice", amount: "250g" },
      { item: "Wild Mushrooms (Porcini, Shiitake)", amount: "300g" },
      { item: "Vegetable Broth", amount: "1L" },
      { item: "Dry White Wine", amount: "120ml" },
      { item: "Saffron threads", amount: "1 pinch" },
      { item: "Parmesan Cheese", amount: "100g" },
    ],
    instructions: [
      "Prepare the saffron broth by gently heating the vegetable broth and adding the saffron threads.",
      "In a wide pan, sweat the finely chopped shallots until translucent, then add the mushrooms and cook until browned.",
      "Add the Arborio rice, toasting it until the grains look slightly translucent at the edges.",
      "Deglaze with white wine and stir until evaporated.",
      "Gradually add the hot broth one ladle at a time, stirring continuously until the rice is al dente and creamy.",
      "Remove from heat and vigorously stir in the parmesan and a knob of cold butter."
    ],
    author: {
      id: "u2",
      name: "Chef Mario",
      avatar: "https://i.pravatar.cc/150?img=11"
    }
  },
  {
    id: "r2",
    title: "Rustic Roasted Tomato Basil Soup",
    description: "The ultimate comfort food, elevated. Roasting the tomatoes brings out an incredible sweetness that pairs perfectly with fresh basil.",
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop",
    prepTime: "60 mins",
    difficulty: "Beginner",
    servings: 4,
    ingredients: [
      { item: "Roma Tomatoes", amount: "1.5kg" },
      { item: "Garlic", amount: "1 bulb" },
      { item: "Fresh Basil", amount: "1 bunch" },
      { item: "Heavy Cream", amount: "100ml" },
      { item: "Olive Oil", amount: "4 tbsp" },
      { item: "Sourdough Bread (for grilled cheese)", amount: "4 slices" },
    ],
    instructions: [
      "Preheat the oven to 200°C (400°F). Halve the tomatoes and place them on a baking tray.",
      "Slice the top off the garlic bulb, wrap it in foil, and place it on the tray.",
      "Drizzle everything generously with olive oil, salt, and pepper. Roast for 45 minutes.",
      "Squeeze the roasted garlic cloves out of their skin and place them in a blender with the roasted tomatoes and fresh basil.",
      "Blend until smooth. Transfer to a pot, stir in the heavy cream, and bring to a gentle simmer.",
      "Serve piping hot with a grilled cheese sandwich on the side."
    ],
    author: {
      id: "u3",
      name: "Elena Rossi",
      avatar: "https://i.pravatar.cc/150?img=5"
    }
  },
  {
    id: "r3",
    title: "Matcha & White Chocolate Lava Cake",
    description: "A striking, molten dessert combining the earthy bitterness of ceremonial matcha with the sweet richness of white chocolate.",
    imageUrl: "https://images.unsplash.com/photo-1622353381014-411bd030095f?q=80&w=1200&auto=format&fit=crop",
    prepTime: "25 mins",
    difficulty: "Advanced",
    servings: 2,
    ingredients: [
      { item: "White Chocolate", amount: "100g" },
      { item: "Unsalted Butter", amount: "60g" },
      { item: "Powdered Sugar", amount: "40g" },
      { item: "Eggs (Room Temp)", amount: "2 large" },
      { item: "Ceremonial Matcha Powder", amount: "1.5 tbsp" },
      { item: "All-purpose Flour", amount: "30g" },
    ],
    instructions: [
      "Preheat oven to 200°C (400°F) and thoroughly butter two ramekins, dusting them with a little sugar or flour.",
      "Melt the white chocolate and butter together over a double boiler until smooth.",
      "In a separate bowl, whisk the eggs and powdered sugar until pale and frothy.",
      "Sift the matcha powder and flour into the egg mixture and gently fold it in.",
      "Slowly fold the melted white chocolate into the batter until just combined. Do not overmix.",
      "Divide the batter into the ramekins and bake for exactly 11 minutes.",
      "Let rest for 1 minute before carefully inverting onto a plate. Serve immediately."
    ],
    author: {
      id: "u1", // Represents the current user if logged in
      name: "Guest Chef",
      avatar: "https://i.pravatar.cc/150?img=32"
    }
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>(MOCK_RECIPES);
  const [favorites, setFavorites] = useState<string[]>(["r1"]); 

  const login = (email: string) => {
    // Simulate login
    setUser({
      id: "u1",
      name: email.split("@")[0] || "Chef User",
      email: email,
      avatar: "https://i.pravatar.cc/150?img=32",
    });
  };

  const logout = () => {
    setUser(null);
  };

  const toggleFavorite = (recipeId: string) => {
    setFavorites((prev) => 
      prev.includes(recipeId) 
        ? prev.filter(id => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const addRecipe = (recipe: Recipe) => {
    setRecipes((prev) => [recipe, ...prev]);
  };

  const deleteRecipe = (recipeId: string) => {
    setRecipes((prev) => prev.filter(r => r.id !== recipeId));
    setFavorites((prev) => prev.filter(id => id !== recipeId)); // also remove from favorites
  };

  return (
    <AppContext.Provider value={{ user, recipes, favorites, login, logout, toggleFavorite, addRecipe, deleteRecipe }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
}
