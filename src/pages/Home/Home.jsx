import Hero from "./sections/Hero";
import OurFeatures from "./sections/OurFeatures";
import FAQS from "./sections/FAQS";
import Banner from "./sections/Banner";
import ContactUsSection from "../../components/commonSections/ContactUsSection";

const Home = () => {
  return (
    <article>
      <Hero />
      <OurFeatures />
      <FAQS />
      <Banner />

      <ContactUsSection />
    </article>
  );
};

export default Home;
