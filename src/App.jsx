<<<<<<< HEAD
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

  
=======
import Category from "./Category/Category"
import Footer from "./Footer/Footer"
import HeroSection from "./HeroSection/HeroSection"
import Navbar from "./Navbar/Navbar"
import OurCustomerSay from "./OurCustomeurSay/OurCustomerSay"
import Product from "./Product/Product"
import TopNavbar from "./TopNavbar/TopNavbar"
import TopSellingProduct from "./TopSellingProduct/TopSellingProduct"
import WhyShopFN from "./WhyShopFN/WhyShopFN"


const App = () => {
  return (
    <>
        <TopNavbar/>  
        <Navbar/>  
        <HeroSection/>
        <Category/>
        <Product/>
        <TopSellingProduct/>
        <WhyShopFN/>
        <OurCustomerSay/>
        <Footer/>
    </>
  )
}

export default App
>>>>>>> b8f45f5 (update project)
