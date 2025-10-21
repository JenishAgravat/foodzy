function Header(){

    return(
        <div className="header flex items-center p-2 shadow justify-between">
            <div className="logo_container">
            <img src="./images/foodzy.png" alt="foodzy" className="h-20 border-gray-100 rounded-full ml-2 hover:cursor-pointer" />
            </div>
            <div className="nav_iems">
            <ol className="flex gap-4 mr-3 text-amber-300 hover:cursor-pointer">
            <ul className="hover:text-amber-400">Resturants</ul>
            <ul className="hover:text-amber-400">Cart</ul>
            <ul className="hover:text-amber-400">About us</ul>
            <ul className="hover:text-amber-400"> Contact us</ul>
            </ol>
            </div>
        </div>
    );
}

export default Header;