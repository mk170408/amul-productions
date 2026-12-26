/**
 * AMUL PRODUCTIONS - Structured Content & Real Amul Packaging Registry
 * --------------------------------------------------------------------
 * Uses locally bundled real Amul product packaging photos (stored in
 * assets/images/real/) alongside serving photography (assets/images/)
 * so every card, flavor switcher, milk carton, and modal works offline
 * and deploys cleanly on GitHub and Vercel.
 */

window.AMUL_DATA = {
  flavors: [
    {
      id: "vanilla",
      name: "Vanilla Magic",
      title: "Amul Vanilla Magic",
      tagline: "Classic creamy scoop in the iconic tub",
      description:
        "Silky, aromatic vanilla cream crafted with real milk — the classic family favorite that pairs effortlessly with brownies, fruit salads, and every celebration.",
      notes: ["Real Milk Ice Cream", "Classic Favorite", "Velvety Smooth"],
      image: "assets/images/real/ice-vanilla.jpg",
      servingImage: "assets/images/flavor-vanilla.jpg",
      bg: "#FFF8EC",
      accent: "#C9963B",
      accentDark: "#8F651B",
      scoopColor: "#FFF5DF",
      scoopShade: "#EAD6B1",
      particles: ["#FFFDF6", "#F7E7C6", "#E5B96B", "#FFFFFF"],
      messages: [
        "A little scoop of happiness!",
        "Simple, timeless, purely creamy!",
        "Vanilla Magic unlocked!"
      ]
    },
    {
      id: "chocolate",
      name: "Chocolate Magic",
      title: "Amul Chocolate Magic Sundae",
      tagline: "Swirled cocoa indulgence in every tub",
      description:
        "Velvety ice cream layered with rich dark chocolate sauce swirls and chunks — crafted for true chocolate lovers craving a classic Amul sundae scoop.",
      notes: ["Sundae Swirl", "Rich Cocoa", "Real Milk"],
      image: "assets/images/real/ice-chocolate.jpg",
      servingImage: "assets/images/flavor-chocolate.jpg",
      bg: "#F2E6DF",
      accent: "#6B3A26",
      accentDark: "#432012",
      scoopColor: "#5C301E",
      scoopShade: "#3B1C10",
      particles: ["#6B3A26", "#9E6A52", "#F5E9DF", "#3F1F12"],
      messages: [
        "Double cocoa joy in one scoop!",
        "Warning: dangerously delicious!",
        "Chocolate Magic, served cold!"
      ]
    },
    {
      id: "strawberry",
      name: "Strawberry Magic",
      title: "Amul Strawberry Magic Sundae",
      tagline: "Blushing berry ribbons & real milk cream",
      description:
        "Playful, chilled creamy scoops crowned with bright glossy strawberry sauce ribbons for a refreshing sweet finish that brings instant smiles.",
      notes: ["Berry Ribbon", "Sundae Favorite", "Crowd Pleaser"],
      image: "assets/images/real/ice-strawberry.jpg",
      servingImage: "assets/images/flavor-strawberry.jpg",
      bg: "#FDECEF",
      accent: "#C8102E",
      accentDark: "#8F0A20",
      scoopColor: "#F9B8C6",
      scoopShade: "#E0879B",
      particles: ["#FFDAE3", "#E65C7A", "#C8102E", "#FFFFFF"],
      messages: [
        "A little scoop of berry happiness!",
        "Sweet, rosy, and utterly dreamy!",
        "Fresh smiles in every swirl!"
      ]
    },
    {
      id: "butterscotch",
      name: "Butterscotch Bliss",
      title: "Amul Butterscotch Bliss",
      tagline: "Golden caramel cream & crunchy praline bites",
      description:
        "Smooth butterscotch ice cream generously studded with crunchy caramelized cashew praline bits for that unmistakable golden crunch.",
      notes: ["Crunchy Praline", "Golden Classic", "Real Milk"],
      image: "assets/images/real/ice-butterscotch.jpg",
      servingImage: "assets/images/flavor-butterscotch.jpg",
      bg: "#FCF0DC",
      accent: "#C67B17",
      accentDark: "#8D520A",
      scoopColor: "#EFC57E",
      scoopShade: "#C99342",
      particles: ["#F8DFB4", "#D88E28", "#FFF7E8", "#A96314"],
      messages: [
        "Crunch, swirl, smile, repeat!",
        "Golden Butterscotch Bliss delivered!",
        "Caramel perfection in a spoon!"
      ]
    },
    {
      id: "mango",
      name: "King Alphonso",
      title: "Amul King Alphonso",
      tagline: "Tropical Alphonso mango goodness scooped to order",
      description:
        "Lush, vibrant mango ice cream made with the unmistakable sweetness of Alphonso mangoes — capturing golden Indian summers in every spoonful.",
      notes: ["Alphonso Mango", "Summer Favorite", "Creamy Pulp"],
      image: "assets/images/real/ice-mango.jpg",
      servingImage: "assets/images/flavor-mango.jpg",
      bg: "#FFF3D6",
      accent: "#E08900",
      accentDark: "#A35F00",
      scoopColor: "#FFC64B",
      scoopShade: "#E39F1D",
      particles: ["#FFD166", "#FFAA00", "#FFF8E1", "#E07A00"],
      messages: [
        "Instant summer in one scoop!",
        "King Alphonso magic right here!",
        "Sunny smiles, spoon after spoon!"
      ]
    }
  ],

  milkVarieties: [
    {
      id: "taaza",
      name: "Amul Taaza",
      type: "Homogenised Toned Milk",
      shortLabel: "Taaza",
      tagline: "Fresh everyday lightness for the whole family",
      description:
        "The iconic blue Tetra Pak — a beloved daily staple with a clean, balanced taste ideal for morning tea, coffee, breakfast bowls, and chilled glasses anytime.",
      highlights: ["Everyday Staple", "Balanced & Fresh", "Long-Life Tetra Pak"],
      packImage: "assets/images/real/milk-taaza.jpg",
      packPrimary: "#1D6EC7",
      milkTint: "#FFFFFF",
      sectionBg: "#F1F7FF"
    },
    {
      id: "gold",
      name: "Amul Gold",
      type: "Standardised / Full Cream",
      shortLabel: "Gold",
      tagline: "Rich, velvety creaminess for indulgent moments",
      description:
        "The classic red-and-white Amul Gold pack — full-bodied and wonderfully creamy for thick malai, homemade desserts, festive kheer, and rich milkshakes.",
      highlights: ["Rich & Creamy", "Ideal for Desserts", "Family Favorite"],
      packImage: "assets/images/real/milk-gold.jpg",
      packPrimary: "#C8102E",
      milkTint: "#FFFBF0",
      sectionBg: "#FFF6EE"
    },
    {
      id: "slim",
      name: "Amul Slim 'n' Trim",
      type: "Skimmed Milk",
      shortLabel: "Slim 'n' Trim",
      tagline: "Crisp, light goodness for mindful routines",
      description:
        "A light, smooth skimmed milk Tetra Pak that keeps smoothies, iced lattes, and everyday cups refreshing without heaviness.",
      highlights: ["Light & Crisp", "Skimmed Milk", "Everyday Balance"],
      packImage: "assets/images/real/milk-slim.jpg",
      packPrimary: "#0D8A7B",
      milkTint: "#F7FCFC",
      sectionBg: "#EEFAF8"
    },
    {
      id: "lactose-free",
      name: "Amul Lactose Free",
      type: "Lactose Free Milk",
      shortLabel: "Lactose Free",
      tagline: "Gentle enjoyment of real milk goodness",
      description:
        "Specially prepared for people who are lactose intolerant, Amul Lactose Free Milk contains less than 0.1% lactose so you can enjoy real milk taste with comfort.",
      highlights: ["< 0.1% Lactose", "Easy to Enjoy", "Real Milk Taste"],
      packImage: "assets/images/real/milk-lactosefree.jpg",
      packPrimary: "#133A6E",
      milkTint: "#FAFDFE",
      sectionBg: "#EEF4FB"
    }
  ],

  products: [
    {
      id: "butter",
      name: "Butter",
      brandName: "Amul Pasteurised Butter",
      category: "Everyday Staples",
      filterGroup: "staples",
      description:
        "Utterly butterly delicious golden butter made to melt across warm toast, pav bhaji, parathas, and bakes.",
      longDescription:
        "No Indian breakfast table feels complete without the iconic yellow Amul Butter carton. Smooth, rich, and effortlessly spreadable straight onto crisp toast or swirled generously into hot dishes.",
      pairings: ["Warm Toast", "Pav Bhaji", "Garlic Bread", "Parathas"],
      image: "assets/images/real/amul-butter.jpg",
      servingImage: "assets/images/prod-butter-alt.jpg"
    },
    {
      id: "cheese",
      name: "Cheese",
      brandName: "Amul Processed Cheese",
      category: "Cheese & Cooking",
      filterGroup: "cooking",
      description:
        "Pure milk cheese cubes and blocks that grate cleanly and melt smoothly into sandwiches, pastas, and pizzas.",
      longDescription:
        "Mild, creamy, and endlessly versatile — whether unwrapped as bite-sized cubes for snacks, grated over hot pasta, or layered inside grilled sandwiches for that irresistible golden melt.",
      pairings: ["Grilled Sandwiches", "Wood-Fired Pizza", "Mac & Cheese", "Snack Cubes"],
      image: "assets/images/real/amul-cheese.jpg",
      servingImage: "assets/images/prod-cheese.jpg"
    },
    {
      id: "paneer",
      name: "Paneer",
      brandName: "Amul Malai Paneer Fresh",
      category: "Cheese & Cooking",
      filterGroup: "cooking",
      description:
        "Soft, fresh malai paneer crafted for rich curries, smoky tikkas, wraps, and wholesome family dinners.",
      longDescription:
        "Fresh, tender cottage cheese that holds its shape in simmering gravies while soaking up aromatic spices — a kitchen favorite for quick stir-fries and festive feasts alike.",
      pairings: ["Paneer Tikka", "Palak Paneer", "Kathi Rolls", "Bhurji"],
      image: "assets/images/real/amul-paneer.jpg",
      servingImage: "assets/images/prod-paneer.jpg"
    },
    {
      id: "ghee",
      name: "Ghee",
      brandName: "Amul Pure Ghee",
      category: "Everyday Staples",
      filterGroup: "staples",
      description:
        "Aromatic, granular golden ghee in the iconic carton that enriches dals, rotis, biryanis, and festive sweets.",
      longDescription:
        "Made from fresh cream for a warm, nutty fragrance and classic granular texture. A spoonful elevates everyday rice, khichdi, and homemade mithai effortlessly.",
      pairings: ["Warm Rotis", "Dal Tadka", "Halwa & Sweets", "Biryani"],
      image: "assets/images/real/amul-ghee.jpg",
      servingImage: "assets/images/prod-ghee-alt.jpg"
    },
    {
      id: "curd",
      name: "Curd",
      brandName: "Amul Masti Dahi",
      category: "Desserts & Chilled",
      filterGroup: "chilled",
      description:
        "Thick, silky-smooth Masti Dahi that brings cool balance to hearty meals, fruit bowls, raitas, and dips.",
      longDescription:
        "Creamy set curd made from pasteurised milk with a gentle, refreshing tang — delicious enjoyed plain with a meal, whisked into spiced raita, or topped with fresh fruit.",
      pairings: ["Cucumber Raita", "Fruit Bowls", "Paratha Side", "Smoothie Base"],
      image: "assets/images/real/amul-curd.jpg",
      servingImage: "assets/images/prod-curd.jpg"
    },
    {
      id: "cream",
      name: "Cream",
      brandName: "Amul Fresh Cream",
      category: "Cheese & Cooking",
      filterGroup: "cooking",
      description:
        "Smooth, pourable fresh cream in the classic blue carton for velvety gravies, fruit cream, and ganache.",
      longDescription:
        "The pantry secret to silky restaurant-style curries, glossy chocolate ganache, chilled fruit salads, and velvety soups right in your home kitchen.",
      pairings: ["Fruit Cream", "Butter Masala", "Chocolate Ganache", "Pasta Sauces"],
      image: "assets/images/real/amul-cream.jpg",
      servingImage: "assets/images/prod-cream.jpg"
    },
    {
      id: "milk-powder",
      name: "Milk Powder",
      brandName: "Amulya Dairy Whitener",
      category: "Everyday Staples",
      filterGroup: "staples",
      description:
        "Fine, quick-dissolving dairy whitener for rich morning chai, frothy coffee, travel ease, and sweets.",
      longDescription:
        "Beloved Amulya goodness that dissolves smoothly into hot cups of tea, creamy coffee, baking batters, and homemade Indian desserts anytime.",
      pairings: ["Morning Chai", "Filter Coffee", "Gulab Jamun", "Home Baking"],
      image: "assets/images/real/amul-milkpowder.jpg",
      servingImage: "assets/images/prod-milkpowder.jpg"
    },
    {
      id: "chocolates",
      name: "Chocolates",
      brandName: "Amul Dark Chocolate (55%)",
      category: "Desserts & Chilled",
      filterGroup: "chilled",
      description:
        "Rich 55% cocoa Amul Dark Chocolate crafted from fine cocoa beans for gifting, baking, and sweet breaks.",
      longDescription:
        "Bold, silky, and irresistibly smooth — perfect to enjoy square by square, melt into warm hot chocolate, or fold into decadent homemade brownies.",
      pairings: ["Sweet Gifting", "Hot Chocolate", "Brownie Baking", "Evening Treat"],
      image: "assets/images/real/amul-chocolate.jpg",
      servingImage: "assets/images/prod-chocolates.jpg"
    },
    {
      id: "buttermilk",
      name: "Buttermilk",
      brandName: "Amul Masti Spiced Buttermilk",
      category: "Desserts & Chilled",
      filterGroup: "chilled",
      description:
        "Chilled, spiced Amul Masti chaas crafted to cool down sunny afternoons and complement every meal.",
      longDescription:
        "Light, tangy, and gently spiced straight from the refrigerator — a refreshing Indian favorite alongside hearty lunches or as an anytime sip.",
      pairings: ["Afternoon Cooler", "Spiced Meals", "On-the-Go Sip", "Festive Brunch"],
      image: "assets/images/real/amul-buttermilk.jpg",
      servingImage: "assets/images/prod-buttermilk.jpg"
    }
  ],

  moods: [
    {
      id: "sweet",
      label: "Sweet Mood",
      subtitle: "Indulgent treats & dessert magic",
      quote: "Life is sweeter when you scoop Strawberry Magic and break off a square of Amul Dark Chocolate.",
      bg: "#FDECEF",
      accent: "#C8102E",
      items: [
        {
          name: "Amul Strawberry Magic",
          caption: "Creamy real milk scoops with glossy berry ribbons.",
          image: "assets/images/real/ice-strawberry.jpg",
          tag: "Ice Cream"
        },
        {
          name: "Amul Dark Chocolate",
          caption: "Rich 55% cocoa bar crafted for joyful sweet breaks.",
          image: "assets/images/real/amul-chocolate.jpg",
          tag: "Chocolates"
        }
      ]
    },
    {
      id: "breakfast",
      label: "Breakfast Mood",
      subtitle: "Warm, golden morning rituals",
      quote: "Crispy toast with Amul Butter, melted Amul Cheese, and fresh Amul Taaza — mornings done right.",
      bg: "#FFF5E1",
      accent: "#C97E0A",
      items: [
        {
          name: "Amul Butter",
          caption: "Utterly butterly delicious spread for warm toast.",
          image: "assets/images/real/amul-butter.jpg",
          tag: "Morning Classic"
        },
        {
          name: "Amul Taaza",
          caption: "Fresh toned milk for cereal, chai, and coffee.",
          image: "assets/images/real/milk-taaza.jpg",
          tag: "Daily Pour"
        },
        {
          name: "Amul Cheese Cubes",
          caption: "Pure milk cheese for toasted sandwiches and omelettes.",
          image: "assets/images/real/amul-cheese.jpg",
          tag: "Savory Melt"
        }
      ]
    },
    {
      id: "healthy",
      label: "Healthy Mood",
      subtitle: "Wholesome everyday nourishment",
      quote: "Light, balanced dairy favorites — Amul Slim 'n' Trim and soft Amul Malai Paneer for daily meals.",
      bg: "#EEF5FC",
      accent: "#164488",
      items: [
        {
          name: "Amul Slim 'n' Trim",
          caption: "Light, smooth skimmed milk tailored to mindful routines.",
          image: "assets/images/real/milk-slim.jpg",
          tag: "Skimmed Milk"
        },
        {
          name: "Amul Malai Paneer",
          caption: "Soft, fresh cubes for salads, tikkas, and curries.",
          image: "assets/images/real/amul-paneer.jpg",
          tag: "Kitchen Hero"
        }
      ]
    },
    {
      id: "refreshing",
      label: "Refreshing Mood",
      subtitle: "Cool sips & chilled bowls",
      quote: "Beat the midday heat with chilled Amul Masti Spiced Buttermilk and silky Amul Masti Dahi.",
      bg: "#ECF9F5",
      accent: "#0D8A7B",
      items: [
        {
          name: "Amul Masti Buttermilk",
          caption: "Chilled, gently spiced chaas for sunny afternoons.",
          image: "assets/images/real/amul-buttermilk.jpg",
          tag: "Cool Sip"
        },
        {
          name: "Amul Masti Dahi",
          caption: "Thick, cooling curd for raitas and meal bowls.",
          image: "assets/images/real/amul-curd.jpg",
          tag: "Silky Bowl"
        }
      ]
    }
  ]
};
