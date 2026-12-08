
function sendResults(response, matches, errorMessage){
    //Atleast 1 match found - array not empty
    if (matches.length > 0){
        //Convert array to json text and send it to browser
        response.json(matches);
    }else{
        //Send error message to browser
        response.json({message: errorMessage});
    }
}

module.exports = {
    sendResults
};