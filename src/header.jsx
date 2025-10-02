function Header(){

    return(
        <header className="flex items-center p-2 bg-gray-200 shadow justify-between">
            <img src="./images/foodzy.png" alt="foodzy" className="h-20 border-gray-100 rounded-full ml-2" />
            <ol className="flex gap-4 mr-3 text-amber-400 hover:cursor-pointer  ">
            <ul>Resturants</ul>
            <ul>Cart</ul>
            <ul>About us</ul>
            <ul>Contact us</ul>
            </ol>
        </header>
    );
}

export default Header;