const provider = require("./data-exporter.js");
const helper = require("./response-helper.js");

//Get only galleries out of the provider array
const galleries = provider.galleries;


function handleAllGalleries(app){
    app.get("/api/galleries", function(request, response){
        //Send the whole galleries array
        response.json(galleries);
    });
}

function handleGalleriesByCountry(app){
    app.get("/api/galleries/:country", function(request, response){
        //So it doesnt throw unnecessary errors
        const country = request.params.country.toLowerCase();
        const matches = galleries.filter(function(gallery){
            return gallery.GalleryCountry.toLowerCase() === country;
        });
        helper.sendResults(response, matches, `No galleries found from ${request.params.country}`);
    });
}


module.exports = {
    handleAllGalleries,
    handleGalleriesByCountry
};