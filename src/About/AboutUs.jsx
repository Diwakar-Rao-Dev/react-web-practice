import { Coffee, Star, UserGroup } from "lucide-react"
import AboutImage from "../assets/hotel.jpg"

const AboutUs = () => {
    return (
        <>
            <div className="flex justify-around">
                <div>
                    <img src={AboutImage} alt="" className="h-70 w-200" />
                </div>

                <div className="text-amber-50 bg-black pl-15 pt-8 border-2">
                    <p className="text-amber-400">ABOUT US</p>
                    <h2 className="text-4xl">A Place Where <br /> Food Brings <span className="text-amber-400">People Together</span></h2>
                    <p>We are passionate about serving delicious food made from fresh ingridients. Our restaurant is a perfect place to enjoy great food with family and friend in a warm and cozy atmosphere</p>
                    <div className="flex justify-around pt-7">
                        <div className="flex gap-1">
                            <Coffee className="mt-3 text-amber-400"/>
                            <div>
                                <b>Authentic Taste</b>
                                <p>Traditional & modern recipes</p>
                            </div>
                        </div>
                        <div className="flex gap-1">
                            <UserGroup className="mt-3 text-amber-400"/>
                            <div>
                                <b>Family Friendly</b>
                                <p>Perfect for all ages</p>
                            </div>
                        </div>
                        <div className="flex gap-1">
                            <Star className="mt-3 text-amber-400"/>
                            <div>
                                <b>Memorable Experience</b>
                                <p>More than just food</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AboutUs