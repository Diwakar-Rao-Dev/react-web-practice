import { Star } from "lucide-react"


const OurCustomerSay = () => {
  return (
    <>
    <div className="p-10">
        <h2 className="text-pink-500 text-5xl font-bold ml-85">What Our Customers Say</h2>
        <p className="text-xl ml-105">Join thousands of satisfied fashion lovers</p>
        <div className="flex justify-evenly p-5">
            <div className="h-70 w-100 bg-amber-200 shadow-2xs rounded-2xl">
                <div className="flex p-5 text-amber-300 mt-4 pl-7">
                    <Star /><Star /><Star /><Star /><Star/>
                </div>
                <p className="p-2 pl-7">"Absolutely love FashionNova! The quality is amazing and shipping was super fast. I've already ordered three more times!"</p>
                <div className="flex gap-2 pb-4 ml-4 mt-2 pl-3">
                    <b className="bg-pink-200 text-pink-500 rounded-4xl h-12 w-12 p-3 mt-1.5">SM</b>
                    <div>
                        <b>Sarah Martinez</b>
                        <p>Verified Buyer</p>
                    </div>
                </div>
            </div>    
            <div className="h-70 w-100 bg-amber-200 rounded-2xl">
                <div className="flex p-5 text-amber-300 mt-4 pl-7">
                    <Star /><Star /><Star /><Star /><Star />    
                </div>    
                <p className="p-2 pl-7">"Best online shopping experience ever! The products look exactly like the pictures and the customer service is top-notch."</p>
                <div className="flex gap-2 pb-4 ml-4 mt-2 pl-3">
                    <b className="bg-blue-100 text-blue-500 rounded-4xl h-12 w-12 p-3 mt-1.5">JD</b>
                    <div>
                        <b>James Davis</b>
                        <p>Verified Buyer</p>
                    </div>
                </div>
            </div>    
            <div className="h-70 w-100 bg-amber-200 rounded-2xl">
                <div className="flex p-5 text-amber-300 mt-4 pl-7">
                    <Star /><Star /><Star /><Star /><Star />    
                </div>   
                <p className="p-2 pl-7">"I'm obsessed! The styles are trendy, prices are affordable, and everything fits perfectly. My new go-to fashion store!"</p> 
                <div className="flex gap-2 pb-4 ml-4 mt-2 pl-3">
                    <b className="bg-fuchsia-200 text-fuchsia-700 rounded-4xl h-12 w-12 p-3 mt-1.5">EW</b>
                    <div className="p-1.5">
                        <b>Emily Wilson</b>
                        <p>Verified Buyer</p>
                    </div>
                </div>
            </div>        
        </div>    
    </div>    
    </>
  )
}

export default OurCustomerSay