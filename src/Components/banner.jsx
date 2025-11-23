import { useRef, useState } from "react"
import axios from "axios"

const SearchLocation = ({ location1, Setlocation }) => {
    const [inputlocation, Setinputlocation] = useState(location1)
    const [result, Setresult] = useState([])
    const [showresults, Setshowresults] = useState(false)
    const timer = useRef(null)
    const handlechange = (e) => {
        const value = e.target.value
        Setinputlocation(value)
        clearTimeout(timer.current)
        timer.current = setTimeout(async () => {
            if (value.trim().length < 2) {
                Setresult([])
                Setshowresults(false)
                return
            }

            const res = await axios.get(
                `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${value}`
            )

            if (res.data.length > 0) {
                Setresult(res.data)
                Setshowresults(true)
            } else {
                Setresult([])
                Setshowresults(false)
            }
        }, 300);

    }

    const handleSelectedresult = (place) => {
        Setlocation(place.display_name)
        Setinputlocation(place.display_name)
        Setshowresults(false)
    }

    const handlenter = (e) => {
        if (e.key === "Enter") {
            if (inputlocation.length > 1 && result.length > 0) {
                Setlocation(result[0].display_name)
                Setinputlocation(result[0].display_name)
            }
            Setshowresults(false)
        }

    }




    return (
        <div className="get-location">
            <svg
                version="1.0"
                id="Layer_1"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 64 64"
                enableBackground="new 0 0 64 64"
                xmlSpace="preserve"
                fill="#ff5200"
                stroke="#ff5200"
            >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                <g id="SVGRepo_iconCarrier">
                    <path
                        fill="#d65600"
                        d="M32,0C18.746,0,8,10.746,8,24c0,5.219,1.711,10.008,4.555,13.93c0.051,0.094,0.059,0.199,0.117,0.289l16,24 
                        C29.414,63.332,30.664,64,32,64s2.586-0.668,3.328-1.781l16-24c0.059-0.09,0.066-0.195,0.117-0.289C54.289,34.008,56,29.219,56,24 
                        C56,10.746,45.254,0,32,0z M32,32c-4.418,0-8-3.582-8-8s3.582-8,8-8s8,3.582,8,8S36.418,32,32,32z"
                    />
                </g>
            </svg>

            <input
                type="text"
                name="loc"
                id="place"
                value={inputlocation}
                onChange={handlechange}
                autoComplete="off"
                placeholder="City......"
                onFocus={() => { if (inputlocation.length > 2) { Setshowresults(true) } }}
                onBlur={() => setTimeout(() => Setshowresults(false), 200)}
                onKeyDown={handlenter}
            />
            <div className={`results ${!showresults ? "resHide" : ""}`}>
                {result.map((place, idx) => (
                    <div className="res" key={idx} onClick={() => handleSelectedresult(place)}>
                        {place.display_name}
                    </div>
                )
                )}
            </div>
        </div>
    )
}

const Banner = ({ search, setsearch, location1, Setlocation }) => {

    const handlechange = (e) => {
        setsearch(e.target.value)
    }
    return (
        <section className="banner">
            <img
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"
                alt=""
                className="leftImg"
            />
            <div className="bannertxt">
                Order food & groceries. Discover best restaurants. Swiggy it!
            </div>
            <div className="location">
                <SearchLocation location1={location1} Setlocation={Setlocation} />
                <input type="text" id="enter-food-res" placeholder="Search for Restaurant"
                    value={search}
                    onChange={handlechange}
                />
            </div>
            <img
                src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"
                alt=""
                className="rightImg"
            />
        </section>
    )
}

export default Banner
