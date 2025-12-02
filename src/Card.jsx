import zebra from"./asset/zebra.avif"
function Card (){
    return(
        <div className="Card">
            <img src={zebra} alt="Card-img"/>
            <h2>Raj Lamichhane</h2>
            <p>Frontend developer</p>
        </div>
    );
}
export default Card