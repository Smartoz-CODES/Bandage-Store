const SERVICES = [
  {
    icon: "/assets/icons/service-easy-wins.svg",
    title: "Easy Wins",
    description: "Get your best looking smile now!",
  },
  {
    icon: "/assets/icons/service-concrete.svg",
    title: "Concrete",
    description:
      "Defalcate is most focused in helping you discover your most beautiful smile",
  },
  {
    icon: "/assets/icons/service-hack-growth.svg",
    title: "Hack Growth",
    description: "Overcame any hurdle or any other problem.",
  },
];

const Services = () => {
  return (
    <section className="section services">
      <div className="container">
        <div className="section-heading">
          <span className="section-eyebrow">Featured Products</span>
          <h2 className="section-title section-title-upper">
            The Best Services
          </h2>
          <p className="section-subtitle">
            Problems trying to resolve the conflict between
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map(({ icon, title, description }) => (
            <div className="service-card" key={title}>
              <img src={icon} alt="" className="service-icon" />
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
