import "./styles/global.css";
import "./components/layout/layout.css";
import "./components/home/home.css";
import "./components/common/common.css";
import "./features/products/products.css";
import "./features/cart/cart.css";

import TopBar from "./components/layout/topbar";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import HeroCategories from "./components/home/HeroCategories";
import Services from "./components/home/Services";
import ProductGrid from "./features/products/ProductGrid";
import FeaturedPosts from "./components/home/FeaturedPosts";
import Testimonials from "./components/home/Testimonials";
import CtaBanner from "./components/home/CtaBanner";

const App = () => {
  return (
    <div className="app-shell">
      <TopBar />
      <Header />

      <main>
        <HeroCategories />

        <section className="section section-products" id="products">
          <div className="container">
            <div className="section-heading">
              <span className="section-eyebrow">Featured Products</span>
              <h1 className="section-title section-title-upper">
                Bestseller Products
              </h1>
              <p className="section-subtitle">
                Problems trying to resolve the conflict between
              </p>
            </div>

            <ProductGrid />
          </div>
        </section>

        <Services />
        <FeaturedPosts />
        <Testimonials />
        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
};

export default App;
