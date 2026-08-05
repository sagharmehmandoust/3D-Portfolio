import NavBar from "./components/NavBar";
import Hero from "./sections/Hero";
import AppShowcase from "./sections/ShowcaseSection";
import LogoShowcase from "./sections/LogoShowcase";
import FeatureCards from "./sections/FeatureCards";

const App = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <AppShowcase />
      <LogoShowcase />
      <FeatureCards />
    </>
  );
};

export default App;
