import { useState } from "react";
import PadThai from "./assets/PadThai.jpg";
import SalmonRoll from "./assets/SalmonRoll.jpg";
import CurryRice from "./assets/CurryRice.jpg";
import Dumplings from "./assets/Dumplings.jpg";
import Pho from "./assets/Pho.png";
import KFC from "./assets/KFC.jpg";

// Recipe Data:
const recipes = [
  {
    id: 1,
    title: "Pad Thai",
    ingredients: [
      "Rice Noodles",
      "Eggs",
      "Shrimps/Chicken",
      "Bean Sprouts",
      "Tamarind Sauce",
    ],
    image: PadThai,
  },
  {
    id: 2,
    title: "Salmon Sushi Roll",
    ingredients: ["Sushi Rice", "Salmon", "Avocado", "Nori Seaweed", "Wasabi"],
    image: SalmonRoll,
  },
  {
    id: 3,
    title: "Japanese Curry Rice",
    ingredients: ["Curry Roux", "Chicken/Pork", "Potatoes", "Carrots", "Rice"],
    image: CurryRice,
  },
  {
    id: 4,
    title: "Pork Dumplings",
    ingredients: [
      "Ground Pork",
      "Dumpling Wrappers",
      "Cabbage",
      "Garlic",
      "Sesame Oil",
    ],
    image: Dumplings,
  },
  {
    id: 5,
    title: "Pho",
    ingredients: [
      "Rice Noodles",
      "Beef",
      "Beef Broth",
      "Fresh Herbs",
      "Onions",
    ],
    image: Pho,
  },
  {
    id: 6,
    title: "Korean Fried Chicken",
    ingredients: ["Chicken", "Batter", "Garlic", "Soy Sauce", "Gochujang"],
    image: KFC,
  },
];

// Styles
const globalStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Lato:wght@300;400&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background-color: #f5efe6;
    font-family: 'Lato', sans-serif;
  }

  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

function InjectStyles() {
  return <style>{globalStyle}</style>;
}
// Recipe Card Component
function RecipeCard({ recipe, index }) {
  const cardStyle = {
    background: "#fffaf4",
    border: "1px solid #d9c5a7",
    borderRadius: "10px",
    width: "260px",
    overflow: "hidden",
    boxShadow: "0 2px 8px rgba(90, 60, 20, 0.08)",
    animation: `fadeUp 0.5s ease both`,
    animationDelay: `${index * 0.1}s`,
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(90, 60, 20, 0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 2px 8px rgba(90, 60, 20, 0.08)";
      }}
    >
      {/* Image */}
      <div
        style={{ position: "relative", overflow: "hidden", height: "170px" }}
      >
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transition: "transform 0.4s ease",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />
        {/* Subtle warm overlay on image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, transparent 60%, rgba(90,55,15,0.25) 100%)",
          }}
        />
      </div>

      {/* Card Body */}
      <div style={{ padding: "18px 20px 20px" }}>
        {/* Decorative divider line */}
        <div
          style={{
            width: "32px",
            height: "2px",
            background: "#a0714f",
            borderRadius: "2px",
            marginBottom: "10px",
          }}
        />

        {/* Title */}
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            fontSize: "17px",
            color: "#3d2409",
            marginBottom: "14px",
            lineHeight: "1.3",
            letterSpacing: "0.01em",
          }}
        >
          {recipe.title}
        </h2>

        {/* Ingredients label */}
        <p
          style={{
            fontFamily: "'Lato', sans-serif",
            fontWeight: 300,
            fontSize: "10px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#a0714f",
            marginBottom: "8px",
          }}
        >
          Ingredients
        </p>

        {/* Ingredients list */}
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "flex",
            flexWrap: "wrap",
            gap: "6px",
          }}
        >
          {recipe.ingredients.map((ingredient, index) => (
            <li
              key={index}
              style={{
                background: "#f0e4d1",
                color: "#5c3a1e",
                fontSize: "11px",
                fontWeight: 400,
                padding: "3px 10px",
                borderRadius: "20px",
                border: "1px solid #d9c5a7",
                whiteSpace: "nowrap",
              }}
            >
              {ingredient}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// RecipeGallery Component
function RecipeGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < recipes.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };
  return (
    <>
      <InjectStyles />

      {/* Page wrapper */}
      <div style={{ minHeight: "100vh", padding: "48px 24px 64px" }}>
        {/* Header */}
        <header style={{ textAlign: "center", marginBottom: "48px" }}>
          <p
            style={{
              fontFamily: "'Lato', sans-serif",
              fontWeight: 300,
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#a0714f",
              marginBottom: "10px",
            }}
          >
            A curated collection
          </p>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              fontSize: "clamp(28px, 5vw, 48px)",
              color: "#3d2409",
              letterSpacing: "0.01em",
              lineHeight: 1.2,
              marginBottom: "16px",
            }}
          >
            Recipe Gallery
          </h1>
          {/* Decorative line under heading */}
          <div
            style={{
              width: "56px",
              height: "2px",
              background: "linear-gradient(to right, #a0714f, #c89a6a)",
              borderRadius: "2px",
              margin: "0 auto",
            }}
          />
        </header>

        {/* Cards grid */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "24px",
            justifyContent: "center",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <RecipeCard recipe={recipes[currentIndex]} index={currentIndex} />
        </div>
        <div style={{ marginTop: "24px", textAlign: "center" }}>
          <button onClick={handlePrev} disabled={currentIndex === 0}>
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === recipes.length - 1}
            style={{ marginLeft: "12px" }}
          >
            Next
          </button>
        </div>

        {/* Footer */}
        <footer
          style={{
            textAlign: "center",
            marginTop: "56px",
            fontFamily: "'Lato', sans-serif",
            fontWeight: 300,
            fontSize: "11px",
            letterSpacing: "0.1em",
            color: "#b89070",
          }}
        >
          {recipes.length} recipes — made with care
        </footer>
      </div>
    </>
  );
}

export default RecipeGallery;
