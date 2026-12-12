import {useState} from "react";
import { salons } from "../constants/salons";
import SalonCard from "../components/SalonCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import {text}  from "../constants/text.js";



function Home(){
    const [search,setSearch]=useState("");
     const filteredSalons=salons.filter((salon)=>salon.name.toLowerCase().includes(search.toLowerCase()));
    return(
        <div className="Container">
            <h1>{text.homeTitle}</h1>
            <SearchBar search={search} setSearch={setSearch} />
            <div className="salon-list">
                {filteredSalons.length>0?(filteredSalons.map((salon)=>(<SalonCard key={salon.id} salon={salon}/>))):(<p>{text.noSalonsFound}</p>)}
            </div>
        </div>
    );}

export default Home;