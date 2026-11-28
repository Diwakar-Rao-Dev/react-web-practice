import MenuImage1 from "../assets/burger.jpg"
import MenuImage2 from "../assets/pizza.jpg"
import MenuImage3 from "../assets/pasta.jpg"
import MenuImage4 from "../assets/cake.jpg"

const OurMenu = () => {
    return (
        <>
            <div>
                <p className="ml-150 pt-5">OUR MENU</p>
                <h2 className="text-2xl font-bold p-2 ml-135">Our <span className="text-yellow-500">Popular</span> Dishes</h2>
                <p className="ml-90 pb-5">Tasty our most loved dishes, made with fresh ingredients and authentic flavors.</p>
              
              
                <div className="flex gap-10 p-3">
                    <div className="border-hidden shadow rounded-xl">
                        <div>
                            <img src={MenuImage1} alt="Burger" className="h-50 w-80 rounded-xl" />
                        </div>
                        <div className="p-5">
                            <b>Classic Burger</b>
                            <p>Juicy patty with fresh veggies and special sauce.</p>
                            <div className=" flex justify-between pt-2">
                                <b className="text-amber-400 pt-4">Rs.249</b>
                                <button className="bg-yellow-500 text-white p-2 rounded-xl ml-2">Order Now</button>
                            </div>
                        </div>
                    </div>

                    <div className="border-hidden shadow rounded-xl">
                        <div>
                            <img src={MenuImage2} alt="Pizza" className="h-50 w-80 rounded-xl" />
                        </div>
                        <div className="p-5">
                            <b>Margherita Pizza</b>
                            <p>Loaded with fresh tomatoes, mozzarella, and basil.</p>
                            <div className=" flex justify-between pt-2">
                                <b className="text-amber-400 pt-4">Rs.249</b>
                                <button className="bg-yellow-500 text-white p-2 rounded-xl ml-2">Order Now</button>
                            </div>
                        </div>
                    </div>

                    <div className="border-hidden shadow rounded-xl">
                        <div>
                            <img src={MenuImage3} alt="Pasta" className="h-50 w-81 rounded-xl" />
                        </div>
                        <div className="p-5">
                            <b>Chocolate Cake</b>
                            <p>Rich and moist chocolate cake with a velvety texture.</p>
                            <div className=" flex justify-between pt-2">
                                <b className="text-amber-400 pt-4">Rs.249</b>
                                <button className="bg-yellow-500 text-white p-2 rounded-xl ml-2">Order Now</button>
                            </div>
                        </div>
                    </div>

                    <div className="border-hidden shadow rounded-xl">
                        <div>
                            <img src={MenuImage4} alt="Cake" className="h-50 w-80 rounded-xl" />
                        </div>
                        <div className="p-5">
                            <b>Choco Lava Cake</b>
                            <p>Warm chocolate cake with a molten center.</p>
                            <div className=" flex justify-between pt-2">
                                <b className="text-amber-400 pt-4">Rs.249</b>
                                <button className="bg-yellow-500 text-white p-2 rounded-xl ml-2">Order Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default OurMenu