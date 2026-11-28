import { ChefHat } from "lucide-react"


const Navbar = () => {
  return (
    <>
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
    </>
  )
}

export default Navbar