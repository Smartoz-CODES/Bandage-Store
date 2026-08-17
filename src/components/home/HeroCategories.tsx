interface CategoryTile {
  id: "a" | "b" | "c" | "d";
  title: string;
  itemCount: string;
  image: string;
}

const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "a",
    title: "Furniture",
    itemCount: "5 Items",
    image: "/assets/images/hero-furniture-a.png",
  },
  {
    id: "b",
    title: "Furniture",
    itemCount: "5 Items",
    image: "/assets/images/hero-furniture-b.png",
  },
  {
    id: "c",
    title: "Furniture",
    itemCount: "5 Items",
    image: "/assets/images/hero-furniture-c.png",
  },
  {
    id: "d",
    title: "Furniture",
    itemCount: "5 Items",
    image: "/assets/images/hero-furniture-d.png",
  },
];

const HeroCategories = () => {
  return (
    <section className="hero-categories container">
      <div className="hero-grid">
        {CATEGORY_TILES.map((tile) => (
          <a
            href="#"
            key={tile.id}
            className={`hero-tile hero-tile-${tile.id}`}
          >
            <img
              src={tile.image}
              alt=""
              className="hero-tile-image"
              loading="lazy"
            />
            <span className="hero-tile-count">{tile.itemCount}</span>
            <span className="hero-tile-title">{tile.title}</span>
            <span className="hero-tile-link">Read More</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default HeroCategories;
