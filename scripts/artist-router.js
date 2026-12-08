const provider = require("./data-exporter.js");
const helper = require("./response-helper.js");

//Get only artists out of the provider array
const artists = provider.artists;


function handleAllArtists(app){
    app.get("/api/artists", function(required, response){
        //Send the whole artists array
        response.json(artists);
    });
}

function handleArtistsByCountry(app){
    app.get("/api/artists/:country", function(required, response){
        //So it doesnt throw unnecessary errors
        const country = required.params.country.toLowerCase();
        const matches = artists.filter(function(artist){
            return artist.Nationality.toLowerCase() === country;
        });
        helper.sendResults(response, matches, `No artists found from ${required.params.country}`);
    });
}


module.exports = {
    handleAllArtists,
    handleArtistsByCountry
};