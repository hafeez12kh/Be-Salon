
 import "./App.css";
import { useState } from "react";

 //fixed saloon data
 const salons =[
      {
        id: 1,
        name: "Glow Salon",rating: 4.5,price: 300,
      },
      {
        id: 2,
        name: "Beauty Salon",rating: 4.0,price: 80,
      },
      {
        id: 3,
        name: "Style Salon",rating: 4.8,price: 420,},

        { id:4,name:"erola salon",rating:4.5,price:320},

        {id:5,name:"salon 5",rating:4.2,price:250}
        ,{id:6,name:"harrycut",rating:4.1,price:300}

 ];


//salon card component

 function SalonCard({salon}){

   return(
    <div className="salon-card">
      <h2>{salon.name}</h2>
      <p> {salon.rating}</p>
      <p>Starting at ${salon.price}</p>

    </div>
   );
 }


 function App(){
  const [search,setSearch]= useState("");
  const filteredSalons=salons.filter((salon)=>salon.name.toLowerCase().includes(search.toLowerCase()));
  return(
    <div className="Container">
      <h1>salons</h1>
      <span>Q</span>
      <input type="text" placeholder="search salons" value={search} onChange={(e)=>setSearch(e.target.value)}/>
      <div className="salon-list">
        {filteredSalons.length>0?(filteredSalons.map((salon)=>(<SalonCard key={salon.id} salon={salon}/>
      ))):(<p>No salons found</p>)}
      </div>
    </div>
  );
 }

export default App;