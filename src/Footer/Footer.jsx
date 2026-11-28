import { ChefHat, Clapperboard, Headset, Mail, MapPinned, Phone, SquarePlay } from "lucide-react"


const Footer = () => {
  return (
    <>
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
    </>
  )
}

export default Footer