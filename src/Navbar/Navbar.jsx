<<<<<<< HEAD
import { ChefHat } from "lucide-react"
=======
import { Handbag, Heart, Search, ShoppingCart, User } from "lucide-react"
>>>>>>> b8f45f5 (update project)


const Navbar = () => {
  return (
    <>
<<<<<<< HEAD
    <header className="flex justify-around p-5">
        <div>
            <h1 className="flex gap-2 font-bold text-3xl"><ChefHat className="text-yellow-500 pt-1 h-10 w-10"/><div className="text-amber-50">Flavor<span className="text-yellow-500">Hub</span></div> </h1>
        </div>
    <nav>
        <ul className="flex gap-5 font-bold text-amber-50">
            <li><a href="#">Home</a></li>
            <li><a href="#">Menu</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Gallary</a></li>
            <li><a href="#">Contact</a></li>
        </ul>  

    </nav>  
        <button className="bg-blue-700 text-amber-50 rounded-2xl p-2"><a href="#">Get a Quote</a></button>
    </header>     
=======
    <div>
        <header className="flex justify-around bg-amber-50 p-3 items-center">
            
            <div className="flex gap-2 font-bold text-4xl ">
                <Handbag className="text-amber-50 mt-1.5 bg-black rounded-4xl h-10 w-10 p-2"/>
                <div>FashionNova</div>
            </div>
            <nav>
                <ul className="flex gap-5 font-bold">
                <li><a href="#">Home</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Product</a></li>
                <li><a href="#">Contact</a></li>
                </ul>    
            </nav>    
            <div className="flex gap-5">
                <Search className="rounded-4xl h-10 w-10 p-2  hover:bg-pink-100 hover:text-pink-500"/>
                <Heart className="rounded-4xl h-10 w-10 p-2  hover:bg-pink-100 hover:text-red-600"/>
                <User className="rounded-4xl h-10 w-10 p-2  hover:bg-pink-100 hover:text-pink-500"/>
                <ShoppingCart className="rounded-4xl h-10 w-10 p-2 hover:bg-pink-100 hover:text-pink-500"/>
            </div>
        </header>    
    </div>    
>>>>>>> b8f45f5 (update project)
    </>
  )
}

export default Navbar