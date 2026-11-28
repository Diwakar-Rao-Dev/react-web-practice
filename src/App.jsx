import "./App.css";
import AboutUs from './About/AboutUs'
import Footer from './Footer/Footer'
import Gallary from './Gallary/Gallary'
import HeroSection from './HeroSection/HeroSection'
import Navbar from './Navbar/Navbar'
import OurMenu from './OurMenu/OurMenu'
import Reservation from './Reservation/Reservation'

function App() {
  return (
    <>
    <div className="background">
      <Navbar/>
      <HeroSection/>
    </div>
    <OurMenu/>
    <AboutUs/>
    <Reservation/>
    <Gallary/>
    <Footer/>
   </> 
  );
}
export default App;

  