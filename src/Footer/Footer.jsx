<<<<<<< HEAD
import { ChefHat, Clapperboard, Headset, Mail, MapPinned, Phone, SquarePlay } from "lucide-react"
=======
import { Star } from "lucide-react"
>>>>>>> b8f45f5 (update project)


const Footer = () => {
  return (
    <>
<<<<<<< HEAD
    <div className="flex justify-evenly bg-black text-amber-50 shadow p-3">
        <div className="pt-7">
            <h1 className="flex gap-2 font-bold text-3xl"><ChefHat className="text-yellow-500 pt-1 h-10 w-10"/><div>Flavor<span className="text-yellow-500">Hub</span></div> </h1>
            <p className="w-100">Good food,great ambiance and memorable moments. visit us and experience the difference0</p>
            <div className="flex gap-5">
                <Headset/>
                <Clapperboard/>
                <SquarePlay/>
            </div>
        </div>

        <div>
            <h3 className="font-bold pt-1">Quick Links</h3>
            <ul>
                <li>Home</li>
                <li>Menu</li>
                <li>About</li>
                <li>Gallery</li>
                <li>Contact</li>
            </ul>
        </div>

        <div>
             <h3 className="font-bold pt-1">Our Menu</h3>
            <ul>
                <li>Breakfast</li>
                <li>Lunch</li>
                <li>Dinner</li>
                <li>Dessert</li>
                <li>Beverages</li>
            </ul>
        </div>

        <div>
            <h1 className="font-bold pt-1">Contact Info</h1>
            <ul>
                <div className="flex gap-1.5"> 
                    <MapPinned/> 
                    <div> 123 Food Street, Your City</div>
                </div><br />
                <div className="flex gap-1.5">
                     <Phone/> 
                    <div> +91 1234567890</div>
                </div><br />
                <div className="flex gap-1.5"> 
                    <Mail/> 
                    <div>info@yourwebsite.com</div>
                </div>
            </ul>
        </div>
    </div>
    
    <div className="flex justify-around bg-black text-amber-50 p-5">
        <p>&copy 2024 FlavorHub. All Right Reserved.</p>
        <p>Privacy Policy | Terms & Conditions</p>
    </div>
=======
      <section className="bg-gray-700">
        <div className="pl-110">
          <p className="p-5 pt-10 pl-50 text-5xl">📧</p>
          <h2 className="text-4xl font-bold text-white p-2">Subscribe to Our Newsletter</h2>
          <p className="p-3 pl-7 text-white">Get the latest updates on new products and exclusive offers</p>
          <p className="text-pink-500 p-2 pl-7 font-weight">Join 50,000+ fashion lovers and get 10% off your first order!</p>
          <div className="p-5">
            <input className="h-10 w-80 border-black rounded-l-2xl bg-white" type="search" name="search" id="search" placeholder="Enter your email" />
            <button className="bg-pink-500 h-10 w-28 rounded-r-2xl">Subscribe</button>
          </div>
        </div>

        <div className="flex justify-around pt-20">
          <div>
            <h2 className="text-2xl font-bold text-white">FashionNova</h2>
            <p className="w-75 text-gray-300">Your ultimate destination for trendy fashion and accessories. Serving 2M+ happy customers worldwide since 2020.</p>
            <p className="flex  text-gray-300"><span className="text-amber-500 flex text-xl"> <Star /><Star /><Star /><Star /><Star /> </span> 4.8/5(50k+reviews)</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Quick Links</h2>
            <p className=" text-gray-300">Home</p>
            <p className=" text-gray-300">About</p>
            <p className=" text-gray-300">Products</p>
            <p className=" text-gray-300">Contact</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Customer Service</h2>
            <p className=" text-gray-300">Track Order</p>
            <p className=" text-gray-300">Returns</p>
            <p className=" text-gray-300">Shipping Info</p>
            <p className=" text-gray-300">FAQs</p>
            <p className=" text-gray-300">Size Guide</p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-white">Follow Us</h2>
            <div>

            </div>
            <b className="text-white">Newsletter</b>
            <p className=" text-gray-300">Get 20% off your first order</p>
            <div>
              <input className="bg-white h-9 w-60 rounded-l-xl" type="search" name="search" id="search" />
              <button className="bg-pink-400 h-9 w-13 rounded-r-xl">g</button>
            </div>
          </div>
        </div>

        <hr className="text-gray-300 p-5"/>

      <div className="p-10">
        <p className="text-gray-300 pl-130">&copy;2026 FshionNova.All rights reseeved</p>
        <p className="text-gray-300 pl-75">Made with ❤️ for fashion lovers worldwide | Free Shipping on Orders ₹500+ | 07-Day Returns | Secure Payment</p>
      </div>
      </section>
      
>>>>>>> b8f45f5 (update project)
    </>
  )
}

export default Footer