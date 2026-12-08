const provider = require("./data-exporter.js");
const helper = require("./response-helper.js");

//Get only paintings out of the provider array
const paintings = provider.paintings;

//All paintings
function handleAllPaintings(app){
    app.get("/api/paintings", function(request, response){
        //Send the whole paintings array
        response.json(paintings);
    });
}

//By painting id
function handlePaintingsById(app){
    app.get("/api/painting/:id", function(request, response){
        const id = Number(request.params.id);
        const matches = paintings.filter(function(painting){
            return painting.paintingID === id;
        });
        helper.sendResults(response, matches, `No paintings found from ${request.params.id}`);
    });
}

//By painting gallery
function handlePaintingsByGallery(app){
    app.get("/api/painting/gallery/:id", function(request, response){
        const id = Number(request.params.id);
        const matches = paintings.filter(function(painting){
            return painting.gallery.galleryID === id;
        });
        helper.sendResults(response, matches, `No paintings found from ${request.params.id}`);
    });
}

//By painting artist
function handlePaintingsByArtist(app){
    app.get("/api/painting/artist/:id", function(request, response){
        const id = Number(request.params.id);
        const matches = paintings.filter(function(painting){
            return painting.artist.artistID === id;
        });
        helper.sendResults(response, matches, `No paintings found from ${request.params.id}`);
    });
}

//By painting year
function handlePaintingsByYear(app){
    app.get("/api/painting/year/:min/:max", function(request, response){
        const min = Number(request.params.min);
        const max = Number(request.params.max);
        const matches = paintings.filter(function(painting){
            return painting.yearOfWork >= min && painting.yearOfWork <= max;
        });
        helper.sendResults(response, matches, `No paintings found between ${request.params.min} and ${request.params.max}`);
    });
}


//By painting title
function handlePaintingsByTitle(app){
    app.get("/api/painting/title/:text", function(request, response){
        const text = request.params.text.toLowerCase();
        const matches = paintings.filter(function(painting){
            return painting.title.toLowerCase().includes(text);
        });
        helper.sendResults(response, matches, `No paintings found between ${request.params.text} in the title`);
    });
}

//By painting colour
function handlePaintingsByColor(app){
    app.get("/api/painting/color/:name", function(request, response){
        const name = request.params.name.toLowerCase();
        const matches = paintings.filter(function(painting){

            const colours = painting.details.annotation.dominantColors;

            //Look for a colour in that array whose name matches
            const matchingColour = colours.find(function(color){
                return color.name.toLowerCase() === name;
            });
            return matchingColour !== undefined;
        });
        helper.sendResults(response, matches, `No paintings found between ${request.params.name} in the title`);
    });
}

module.exports = {
    handleAllPaintings,
    handlePaintingsById,
    handlePaintingsByGallery,
    handlePaintingsByArtist,
    handlePaintingsByYear,
    handlePaintingsByTitle,
    handlePaintingsByColor
};