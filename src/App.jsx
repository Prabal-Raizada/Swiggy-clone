import Navbar from "./Components/navbar"
import Banner from "./Components/banner"
import Restaurants from "./Components/restaurants"
import { useState } from "react"

const App = ()=>{
    const [search, setsearch] = useState("");
    const [location, Setlocation] = useState("")

    return(
        <div>
            <Navbar />
            <Banner search= {search} setsearch= {setsearch} location={location} setlocation={Setlocation} />
            <Restaurants search={search} location={location}/>
        </div>
    )
}
export default App
