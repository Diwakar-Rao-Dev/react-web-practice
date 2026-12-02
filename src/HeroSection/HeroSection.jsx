<<<<<<< HEAD
import { ChefHat, Heart, Leaf, Utensils } from "lucide-react"
=======
import HeroImage from "../assets/p3.jpg"
import { CircleChevronDown, RotateCcw, TruckElectric } from "lucide-react"
>>>>>>> b8f45f5 (update project)


const HeroSection = () => {
    return (
        <>
<<<<<<< HEAD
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
=======
            <div className="flex bg-pink-200 gap-5 p-10 pl-25">
                <div>
                <p className="h-10 w-50 bg-amber-50 text-pink-500 font-bold rounded-3xl p-2 pl-5">New Collection 2026</p>
                <h1 className="text-6xl font-bold">
                    <span className="text-pink-600">Discover</span> <br /> Your Style
                </h1>
                <p className="w-170 text-xl pt-4">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laborum, vitae est neque animi assumenda quasi? Optio iure delectus nihil mollitia dolore a nemo minus harum.</p>
                <div className="flex gap-10">
                    <div className="flex gap-3">
                        <div className="flex gap-4 g-3 h-20 w-65 bg-white shadow-2xl rounded-2xl mt-12 items-center p-4">
                            <TruckElectric className="h-12 w-12 bg-red-100 rounded-xl text-pink-700 p-3" />
                            <div>
                                <b>Free Shipping</b>
                                <p>On orders 500Rs+</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-4">

                        <div className="flex gap-4 g-3 h-20 w-65 bg-white shadow-2xl rounded-2xl mt-12 items-center p-4">
                            <RotateCcw className="h-12 w-12 bg-gray-300 rounded-xl p-3 text-fuchsia-500" />
                            <div>
                                <b>Free Shipping</b>
                                <p>7-days police </p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex gap-5 pt-8">
                    <button className="h-15 w-35 bg-amber-200 font-bold text-xl rounded-4xl hover:scale-103">Shop Now</button>
                    <button className="h-15 w-55 bg-amber-50 font-bold text-xl shadow-2xs rounded-4xl hover:scale-103 ">Explore Collections</button>
                </div>
                <div className="flex gap-40 pt-10">
                    <div className="flex gap-5">
                        <div>
                            <h2 className="text-4xl font-bold text-fuchsia-600">2M+</h2>
                            <p className="text-samll">Happy Customers</p>
                        </div>
                        <div>
                             <div><h2 className="text-4xl font-bold text-fuchsia-600">4.8</h2></div>
                            <p className="text-small">Average Rating</p>
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold text-fuchsia-600">50K+</h2>
                            <p className="text-small">Products</p>
                        </div>
                    </div>
                    <div>
                        <p>Scroll Down</p>
                        <CircleChevronDown className="ml-6 mt-1.5"/>
                    </div>
                </div>
                </div>
                <div className="p-20">
                    <img src={HeroImage} alt="HeroImage" className="h-130 w-150 rounded-2xl"/>
                </div>
            </div>

>>>>>>> b8f45f5 (update project)
        </>
    )
}

export default HeroSection