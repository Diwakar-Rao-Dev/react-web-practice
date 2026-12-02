import { Handbag, Headset, RotateCcw, Truck } from "lucide-react"


const WhyShopFN = () => {
  return (
    <>
    <div className="pt-15 mt-5">
        <h2 className="text-5xl font-bold text-pink-500 pl-85">Why Shop With FashionNova?</h2>
        <p className="text-xl p-4 pl-115">Experience the difference with our premium service</p>
        <div className="flex justify-around p-10">
            <div>
                <Truck className="bg-pink-100 text-pink-400 h-15 w-15 rounded-4xl p-3 ml-10"/>
                <b className="ml-5">Free Shipping</b>
                <p>On all orders over $50</p>
            </div>

            <div>
                <RotateCcw className="bg-blue-100 text-blue-400 h-15 w-15 rounded-4xl p-4 ml-13"/>
                <b className="ml-8">Easy Returns</b>
                <p>07-day hassle-free returns</p>
            </div>

            <div>
                <Handbag className="bg-green-100 text-green-400 h-15 w-15 rounded-4xl p-4 ml-13"/>
                <b className="ml-7">Secure Payment</b>
                <p>100% secure transactions</p>
            </div>

            <div>
                <Headset className="bg-fuchsia-200 text-fuchsia-800 h-15 w-15 rounded-4xl p-4 ml-12"/>
                <b className="ml-7">24/7 Support</b>
                <p>Always here to help you</p>
            </div>
        </div>

        <div className="flex justify-evenly bg-mauve-50 pt-15 pb-15">
            <div className="h-95 w-150 bg-pink-400 rounded-xl text-white pl-10">
                <h2 className="text-5xl pt-6">🏪</h2>
                <h2 className="text-3xl font-bold pt-4">Become a Seller</h2>
                <p className="p-1">Join our platform and start selling your products to millions of customers worldwide.</p>
                <p className="p-1">✓ Zero Commission for First Month</p>
                <p className="p-1">✓ Easy Product Management</p>
                <p className="p-1">✓ 24/7 Seller Support</p>
                <button className="bg-white text-pink-500 font-bold h-10 w-30 rounded-4xl mt-2">Get Started</button>
            </div>
            <div className="h-95 w-150 bg-blue-400 rounded-xl text-white pl-10">
                <h2 className="text-5xl pt-6">🛍</h2>
                <h2 className="text-3xl font-bold pt-4">Become a Buyer</h2>
                <p className="p-1">Discover amazing products from trusted sellers and enjoy exclusive deals.</p>
                <p className="p-1">✓ Free Shipping on Orders 500Rs+</p>
                <p className="p-1">✓ 07-Day Easy Returns</p>
                <p className="p-1">✓ Secure Payment Options</p>
                <button className="bg-white text-blue-700 font-bold h-10 w-35 rounded-4xl mt-3">Start Shopping</button>
            </div>
        </div>
    </div>
    </>
  )
}

export default WhyShopFN