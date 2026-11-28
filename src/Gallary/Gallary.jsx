import GalleryImage1 from "../assets/rest1.jpg"
import GalleryImage2 from "../assets/nan.jpg"
import GalleryImage3 from "../assets/table2.jpg"
import GalleryImage4 from "../assets/cake2.jpg"
import GalleryImage5 from "../assets/table3.jpg"

const Gallary = () => {
  return (
    <>
    <div className="pt-5 bg-black">
        <p className="text-amber-400 ml-155 p-2">GALLERY</p>
        <h2 className="text-4xl text-amber-50 ml-110 pb-3">A Glimpse of Our <span className="text-amber-400">Restaurant</span></h2>
        <div className="flex gap-2">
            <img src={GalleryImage1} alt="" className="h-42 w-70 rounded-xl"/>
            <img src={GalleryImage2} alt="" className="h-42 w-70 rounded-xl"/>
            <img src={GalleryImage3} alt="" className="h-42 w-70 rounded-xl"/>
            <img src={GalleryImage4} alt="" className="h-42 w-70 rounded-xl"/>
            <img src={GalleryImage5} alt="" className="h-42 w-70 rounded-xl"/>
        </div>
    </div>
    </>
  )
}

export default Gallary