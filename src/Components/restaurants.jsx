import { useEffect, useState } from "react";
import data from "../restro.json";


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


const Restaurants = () => {
    const [res, Setres] = useState("");
    useEffect(()=>{
        setTimeout(() => {
            Setres(data.restaurants)
        }, 2000);
    })
    if(res===""){
        return(
        <Shimmer />
    )}

    return (

        <div className="restaurants-container">
            {res.map((e, idx) => {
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
    );
};
export default Restaurants;
