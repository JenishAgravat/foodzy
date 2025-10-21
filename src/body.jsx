import ResturantCard from "./card";

function Body(){



    return(
        <div className="body">
            <div className="search p-6">
                search</div>
            <div className="resturant-container  flex flex-wrap gap-2 pl-9 ">
                < ResturantCard resname="meghna food" cuisine="best south indian restaurant"/>
                < ResturantCard resname="dominoze" cuisine="varitey of pizzas"/>
                < ResturantCard resname="green belly" cuisine="best cafe  i rajkot"/>
                < ResturantCard resname="patel dosa" cuisine="fancy dosa"/>
                < ResturantCard resname="om restaurant" cuisine="chines and punjabi"/>
                < ResturantCard resname="anna madras cafe" cuisine="south indian food"/>
            </div>
        </div>
    )
}

export default Body;