// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import "./index.css"; // ✅ must be here (global reset)
import Header from "./components/Header";
import Footer from "./components/Footer";

import BannerSection from "./pages/BannerSection";
import ProductFeatures from "./pages/ProductFeatures";
import CategorySection from "./pages/CategorySection";
import SpringCollection from "./pages/SpringCollection";
import ProductSection from "./pages/ProductSection";
import DiscountPopup from "./pages/DiscountPopup";
import PetCareSection from "./pages/PetCareSection";
import PetSafeEssentials from "./pages/PetSafeEssentials";
import DiscountBanner from "./pages/DiscountBanner";
import FinessePhilosophyBanner from "./pages/FinessePhilosophyBanner";

// ✅ NEW PAGES (create these files)
import AboutFinesse from "./pages/AboutFinesse";
import FloorHomeCleaners from "./products/FloorHomeCleaners";
import FaqFinesse from "./pages/FaqFinesse";
import LaundryAndFabric from "./products/LaundryAndFabric";
import DishAndKitchenCare from "./products/DishAndKitchenCare";
import ToiletAndBathroomCleaner from "./products/ToiletAndBathroomCleaner";
import HandWashes from "./products/HandWash";
import AutoCare from "./products/AutoCare";
import Contact from "./pages/Contact";
import FloorSparkFloorCleaningLiquid from "./products/FloorSparkFloorCleaningLiquid";
import GlassGlimmerGlassCleaningLiquid from "./products/GlassGlimmerGlassCleaningLiquid";
import FabricFluffFabricConditioningLiquid from "./products/FabricFluffFabricConditioningLiquid";
import LaundryLuminaFabricDetergentLiquid from "./products/LaundryLuminaFabricDetergentLiquid";
import TorqueTidyPremiumAutoShampoo from "./products/TorqueTidyPremiumAutoShampoo";
import HandGlistenLiquidHandWash from "./products/HandGlistenLiquidHandWash";
import ToiletBowlZenToiletBowlCleaningLiquid from "./products/ToiletBowlZenToiletBowlCleaningLiquid";
import BathroomBlissBathroomFloorCleaningLiquid from "./products/BathroomBlissBathroomFloorCleaningLiquid";
import ShippingAndReturn from "./pages/ShippingAndReturn";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Philosophy from "./pages/Philosophy";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";

function HomePage() {
  return (
    <>
      <BannerSection />
      <ProductFeatures />
      <CategorySection />
      <SpringCollection />
      <ProductSection />
      <DiscountPopup />
      <PetCareSection />
      <PetSafeEssentials />
      <DiscountBanner />
      <FinessePhilosophyBanner />
    </>
  );
}

export default function App() {
  return (
    <div>
      <Header />

      {/* ✅ ONLY Route components inside Routes */}
      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* ✅ Your new pages */}
        <Route path="/about" element={<AboutFinesse />} />
        <Route path="/floor-home-cleaners" element={<FloorHomeCleaners />} />
<Route path="/laundry-fabric-care" element={<LaundryAndFabric />} />
<Route path="/dish-kitchen-care" element={<DishAndKitchenCare />} />
<Route path="/toilet-bathroom-cleaners" element={<ToiletAndBathroomCleaner />} />
<Route path="/floor-home-cleaners/floor-cleaner" element={<FloorSparkFloorCleaningLiquid />} />
<Route path="/floor-home-cleaners/glass-cleaner" element={<GlassGlimmerGlassCleaningLiquid />} />
<Route path="/laundry-fabric-care/laundry-liquid" element={<FabricFluffFabricConditioningLiquid />} />
<Route path="/laundry-fabric-care/conditioner" element={<LaundryLuminaFabricDetergentLiquid/>} />
<Route path="/auto-care/car-shampoo" element={<TorqueTidyPremiumAutoShampoo/>} />
<Route path="/hand-washes/foaming" element={<HandGlistenLiquidHandWash/>} />
<Route path="/toilet-bathroom-cleaners/toilet-cleaner" element={<ToiletBowlZenToiletBowlCleaningLiquid/>} />
<Route path="/toilet-bathroom-cleaners/bathroom-cleaner" element={<BathroomBlissBathroomFloorCleaningLiquid/>} />
<Route path="/shipping-returns" element={<ShippingAndReturn />} />
<Route path="/terms" element={<TermsAndConditions />} />
<Route path="/philosophy" element={<Philosophy />} />
<Route path="/privacy-policy" element={<PrivacyPolicy />} />
<Route path="/hand-washes" element={<HandWashes />} />
<Route path="/auto-care" element={<AutoCare />} />
<Route path="/contact" element={<Contact />} />
<Route path="/wishlist" element={<Wishlist />} />
<Route path="/cart" element={<Cart />} />
        {/* Optional: sub routes if you need later */}
        {/* <Route path="/floor-home-cleaners/floor-cleaner" element={<FloorCleaner />} /> */}
        {/* <Route path="/floor-home-cleaners/glass-cleaner" element={<GlassCleaner />} /> */}
  <Route path="/faq" element={<FaqFinesse />} />
        <Route path="*" element={<div style={{ padding: 40 }}>Page Not Found</div>} />
      </Routes>

      <Footer />
    </div>
  );
}
