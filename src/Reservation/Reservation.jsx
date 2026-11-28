

const Reservation = () => {
    return (
        <>
            <div className="flex bg-amber-100">
                <div className="p-5">
                    <p className="text-xl ml-35 font-bold">RESERVATION</p>
                    <h2 className="text-4xl font-bold ml-35">Book Your Table</h2>
                    <p className="ml-35 w-110">plan your visit and enjoy a wonderful dining experience with your loved ones.</p>
                </div>
                <div className="flex ">
                    <div className="p-5 ml-6">
                    <input type="text" placeholder="Your Name" className="border h-7 w-60 p-3"/><br /><br />

                    <input type="date" name="date" placeholder="Select Date" className="border h-7 w-60 p-3"/><br /><br />

                    <input type="text" placeholder="Number of People" className="border h-7 w-60 p-3"/>
                    
                    </div>
                    <br />
                    <div className="w-100 p-5 -ml-5">
                    <input type="text" name="" placeholder="Phone Number" className="border h-7 w-60 p-3"/><br /><br />

                    <input type="text" placeholder="Select Name" className="border h-7 w-60 p-3"/><br /><br />

                    <button className="border bg-amber-400 text-amber-50 h-8 w-60 rounded-xl">Book Now</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Reservation