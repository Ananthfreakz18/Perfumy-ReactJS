function Nav(){
    return(
        <div class="navbar">

        <div class="nav__s1">
            <h1 class="nav__s1__tittle">Udemy</h1>
        </div>

        <div class="nav__s2">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" placeholder="Search for anything here.Tech,Business,Art...."/>
        </div>

        <div class="nav__s3">
            <p>Courses</p>
            <div class="nav__s3__learn">
                <p>My Learning</p>
                <div class="nav__s3__learn__pop">
                    <p>You did not purchase anything yet </p>
                </div>
            </div>

            <i class="fa-solid fa-cart-shopping"></i>
            <i class="fa-solid fa-bell"></i>
            <i class="fa-solid fa-user"></i>
        </div>

        <div class="nav__s4">
            <i class="fa-solid fa-bars"></i>
        </div>
    </div>
    )
}

export default Nav