import Progress from "../../components/Home/Progress-section/Progress";
import Hero from "../../components/Home/Hero/Hero"
import Impact from "../../components/Home/Impact/Impact";
import Stories from "../../components/Home/RStories/Stories"
import Footer from "../../components/Home/Footer/Footer";
import Cta from "../../components/Home/Cta/Cta";

function HomePage() {
  return (
    <div>
      <Hero />
      <Progress />
      <Impact />
      <Stories />
      <Footer />
      <Cta />
    </div>
  );
}

export default HomePage;
