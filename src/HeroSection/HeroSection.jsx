import { ChefHat, Heart, Leaf, Utensils } from "lucide-react"


const HeroSection = () => {
    return (
        <>
            <div className="p-15">
                <div>
                    <p className="text-amber-400 text-4xl p-1.5">Good Food</p>
                    <h1 className="text-amber-50 font-bold text-6xl p-1.5">Great Moments</h1>
                    <p className="text-amber-50 w-130 text-xl p-1.5">Delicious food, cozy ambiance and unforgettable experiences for you and your loved ones.</p>
                    <div className="flex gap-7 pt-8">
                        <button className="bg-yellow-700 text-amber-50 h-13 w-50 rounded-xl">Explore Menu</button>
                        <button className="text-amber-400 border-2 h-13 w-50 rounded-xl ">Book a Table </button>
                    </div>
                </div>
            </div>

            <div className="flex gap-20 bg-black text-amber-50 h-22 items-center pl-30 mt-20">
                <div className="flex gap-2">
                      <Utensils className="text-amber-400 mt-3"/>
                    <div>
                        <b>Fresh Ingredients</b>
                        <p>Always fresh & high quality</p>
                    </div>
                </div>
                <div className="flex gap-2">
                       <ChefHat className="text-amber-400 mt-3"/>
                    <div>
                        <b>Experienced Chefs</b>
                        <p>Delicious & authentic taste</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Leaf className="text-amber-400 mt-3"/>
                    <div>
                        <b>Hygienic Environment</b>
                        <p>Clean & safe for everyone</p>
                    </div>
                </div>
                <div className="flex gap-2">
                       <Heart className="text-amber-400 mt-3 "/>
                    <div>
                        <b>Cozy Ambiance</b>
                        <p>Perfect for family & friends</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HeroSection