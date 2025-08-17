// Use querySelector to get a SINGLE element, not a list
const memeTitle = document.querySelector(".meme-title");
const memeImage = document.querySelector(".meme-image");
const authorOutput = document.querySelector(".author ");
const generateBtns = document.querySelectorAll(".btn");

// Loop through each button in the NodeList  
function getMeme(){
      fetch("https://meme-api.com/gimme/wholesomememes")
      .then(function(response) {
        // Convert the raw response (JSON string) into a JavaScript object
        return response.json();  
      })
      .then(function(data) {
        // Now we can use the JSON data
        memeTitle.innerText = data.title;   // Set meme title
        memeImage.src = data.url;          // Set meme image source (URL of meme)
        authorOutput.innerText = `Meme by: ${data.author}`;
      })   
}

// Loop through the NodeList of buttons
generateBtns.forEach(function(button) {
  // Add the click event listener to and call getMeme()
  button.addEventListener("click", getMeme);
});
// Load a meme when the page first loads
getMeme();