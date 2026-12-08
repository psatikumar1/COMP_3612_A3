const express = require("express");
//Create the application object
const app = express();

const artistRouter = require("./scripts/artist-router.js");
artistRouter.handleAllArtists(app);
artistRouter.handleArtistsByCountry(app);

//8090 for local testing
let port = process.env.PORT || 8090;

app.listen(port, function(){
    console.log("Server running at port: " + port);
})

