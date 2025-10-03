const Navbar = () => {
    return (
        <section className="navbar">
            <div className="navbarWrapper">
                <div className="logo"><img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png" alt="" srcSet="" /></div>
                <div className="navlinks">
                    <ul>
                        <li><a href="">Swiggy Corporate</a></li>
                        <li><a href="">Prtner with us</a></li>
                        <li><button id="get-the-app">Get the App</button></li>
                        <li><a href=""><img src="https://www.pngmart.com/files/23/Profile-PNG-Photo.png" alt="" srcSet="" /></a></li>
                    </ul>
                </div>
            </div>
        </section>
    )
}
export default Navbar