import  {text}  from "../constants/text";

 function SalonCard({salon}){

   return(
    <div className="salon-card">
      <h2>{salon.name}</h2>
      <p> {text.ratingLabel}: {salon.rating}</p>
      <p>{text.startingPrice} {text.currencySymbol}{salon.price}</p>

    </div>
   )
 }
export default SalonCard; 