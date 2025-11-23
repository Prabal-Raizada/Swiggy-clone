import Navbar from "./Components/navbar"
import Banner from "./Components/banner"
import Restaurants from "./Components/restaurants"
import { useState } from "react"

const App = ()=>{
    const [search, setsearch] = useState("");
    const [location1, Setlocation] = useState("")

    return(
        <div>
            <Navbar />
            <Banner search= {search} setsearch= {setsearch} location1={location1} Setlocation={Setlocation} />
            <Restaurants search={search} location1={location1}/>
        </div>
    )
}
export default App
