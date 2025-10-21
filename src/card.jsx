const ResturantCard = (props) =>{

    return(
        <div className="res-card h-70 w-58 border-1 bg-amber-200 hover:cursor-pointer hover:border-amber-400">
            <img className="w-58 h-30 " src="./images/1.jpg" alt="" />
        <h3>{props.resname}</h3>
        <h5>{props.cuisine}</h5>
        <h6>4.4</h6>
        </div>
    )
}


export default ResturantCard