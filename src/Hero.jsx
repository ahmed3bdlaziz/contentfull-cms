import HeroImg from "./assets/hero.svg";
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>contentful cms</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Asperiores
            nostrum, dolore veniam nisi inventore repellat quia ipsa quo
            voluptas! Ratione minus obcaecati impedit? Iusto incidunt iste in
            quaerat accusantium consectetur?
          </p>
        </div>
        <div className="img-container">
          <img src={HeroImg} alt="woman and browser" className="img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
