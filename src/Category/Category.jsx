import FirtImage from "../assets/p1.jpg"
import SecondImage from "../assets/p2.jpg"
import ThirdImage from "../assets/p3.jpg"
import BanImage from "../assets/Ben.jpg"

const Category = () => {
  return (
    <>
    <div className="pl-10">
      <h2 className="text-6xl text-pink-500 font-bold p-5 ml-90">Shop by Category</h2>
      <p className="text-xl ml-80 pb-10">Explore our curated collections designed for every style and occasion</p>
      </div>
      <div className="flex justify-evenly">
        <div>
          <div>
          <img src={FirtImage} alt="" className="absolute h-85 w-100 rounded-2xl hover:scale-102" />
          </div>
          <div className="relative">
            <p>Dresses, Tops, Jeans & More</p>
            <button className="">Shop Now</button>
          </div>
        </div>

        <div>
          <img src={SecondImage} alt="" className="absolute h-85 w-100 rounded-2xl hover:scale-102 hover:div" />
          <div className="relative">
            <p>Shirts, T-Shirts, Jeans & Shoes</p>
            <button>Shop Now</button>
          </div>
        </div>

        <div>
          <img src={ThirdImage} alt="" className="absolute h-85 w-100 rounded-2xl hover:scale-102 object-cover" />
          <div className="relative">
            <h2 className="text-white font-bold text-4xl">Men</h2>
            <p>Boys, Girls, Baby & Toys</p>
            <button>Shop Now</button>
          </div>
        </div>

      </div>

       <div className="pt-30 p-5">
          <img src={BanImage} alt="" className="pl-12 h-50 w-315 hover:scale-102"/>
        </div>
    </>
  )
}

export default Category