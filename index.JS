const express = require("express");
const {status} = recquire("express/lib/response");
const app = express();
const PORT = 3001;
const data = {
 ships : [
   { id: 401, name: "MAC Meaviglia", type: "Cruise Ship",gross_tonnage: "171598", year_built: "2017",operator: "MSC Cruises",home_port: "Valleta" },
   { id: 402, name: "Ever Given", type: "Conatiner Ship",gross_tonnage: "220940", year_built: "2018",operator: "Evergreen Marine",home_port: "Panama City" },
   { id: 403, name: "Queen Mary 2", type: "Ocean Liner",gross_tonnage: "148528", year_built: "2003",operator: "Cunard Line",home_port: "Souththampton" },
   { id: 404, name: "USS Gerald R. Ford", type: "Aircraft Carrrier",gross_tonnage: "100000", year_built: "2017",operator: "United States Navy",home_port: "Norfolk" },
   { id: 405, name: "Harmony of the Seas", type: "Cruise Ship",gross_tonnage: "226963", year_built: "2016",operator: "Royal Caribbean International",home_port: "Nassau" },
   { id: 406, name: "Oasis of the Seas", type: "Cruise Ship",gross_tonnage: "226838", year_built: "2009",operator: "Royal Caribbean International",home_port: "Nassau" },
   { id: 407, name: "HSC Benchijigua", type: "High Speed Ferry",gross_tonnage: "15545", year_built: "2005",operator: "fred. Olsen Express",home_port: "San Sebastian de La Gomera" },
   { id: 408, name: "TI Europe", type: "Oil Tanker",gross_tonnage: "234006", year_built: "2002",operator: "Euronav",home_port: "Antwerp" },
   { id: 409, name: "Symphony of the Seas", type: "Cruise Ship",gross_tonnage: "228081", year_built: "2018",operator: "Royal Caribbean International",home_port: "Miami" },

 ],
};

app.get("/api/developer", (req,res) =>{
    res.json({developer: "Kit Laurence C. Narisma"});
});


app.listen(PORT, () => {
  console.log("Server is running on http://localhost:${PORT}");
});

   

