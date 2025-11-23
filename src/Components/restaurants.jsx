import { useEffect, useState } from "react";
import data from "../restro.json";
import Banner from "./banner";


const Shimmer = () => {
    return (
        <div className="shimmer">
            <div className="fake-cards"></div>
            <div className="fake-cards"></div>
            <div className="fake-cards"></div>
            <div className="fake-cards"></div>
            <div className="fake-cards"></div>
            <div className="fake-cards"></div>
            <div className="fake-cards"></div>
            <div className="fake-cards"></div>
            <div className="fake-cards"></div>
        </div>
    )
}


const Restaurants = ({ search, location1}) => {
    const [res, Setres] = useState("");
    useEffect(() => {
        setTimeout(() => {
            Setres(data.restaurants)
        }, 2000);
    }, [])
    if (res === "") {
        return (
            <Shimmer />
        )
    }
    const filteredres = res.filter((restro) => {
        return (
            restro.name.toLowerCase().includes(search.toLowerCase())

        )
    })

    return (
        <>
            <div className="locationSelected">
                {console.log("location -----------", location1)}
                Location - {location1}
            </div>
            <div className="restaurants-container">

                {filteredres.map((e, idx) => {
                    return (
                        <div className="res-card" key={idx}>
                            <img src={e.image} alt={e.name} className="res-image" />
                            <div className="res-info">
                                <h3 className="res-name">{e.name}</h3>
                                <p className="res-cuisines">{e.cuisines.join(", ")}</p>
                                <div className="res-details">
                                    <span className="res-rating">⭐ {e.rating}</span>
                                    <span className="res-eta">{e.eta}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </>
    );
};
export default Restaurants;
