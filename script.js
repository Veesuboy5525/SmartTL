let input = document.getElementById("input-text");

let output = document.getElementById("output");

let format = document.getElementById("format-type");

let buttonC = document.getElementById("convert-text");

let copy = document.getElementById("copybtn");
let clear = document.getElementById("clear");
//let language = document.getElementById("covnert-lang");



buttonC.addEventListener("click",function(){
      let text = input.value;
      let type= format.value;
      let methods={
        uppercase:text.toUpperCase(),
        lowercase:text.toLowerCase(),
       capitalize:text.charAt(0).toUpperCase()+text.slice(1).toLowerCase(),
       title:text.toLowerCase().replace(/\b\w/g, char => char.toUpperCase()),
       sentence:text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,char => char.toUpperCase()),
       toggle:[...text].map(char => char === char.toUpperCase()? char.toLowerCase():char.toUpperCase()).join('')
       // title:text.toTitleCase(),
       // sentence:text.toSentenceCase(),
       // toggal:text.toToggelCase()
        // lowercase:text.toLowerCase()
      };
      output.innerText = methods[type];

}); 

let convertLang = document.getElementById("covnert-lang");

convertLang.addEventListener("click", async function () {

    let text = input.value.trim();

    let selectedLanguage = document.querySelector(
        'input[name="language"]:checked'
    );

    if (!text) {
        output.innerText = "Please enter some text!";
        return;
    }

    if (!selectedLanguage) {
        output.innerText = "Please select language!";
        return;
    }

    let target = selectedLanguage.value;

    // Source language
    let source = "en";

    try {
        output.innerText = "Translating...";

        let url = new URL(
            "https://api.mymemory.translated.net/get"
        );

        url.searchParams.set("q", text);
        url.searchParams.set("langpair", `${source}|${target}`);

        let response = await fetch(url);

        if (!response.ok) {
            throw new Error("API request failed");
        }

        let data = await response.json();

        if (data.responseStatus !== 200) {
            throw new Error(data.responseDetails);
        }

       let translatedText =
    data.responseData.translatedText;

output.innerText = translatedText;

    } catch (error) {
        output.innerText = error.message;
        console.log(error);
    }

});

function textcopy(){
    let text = document.getElementById("output").innerText;
    if(text.trim()===""){
        alert("Please enter text first!");
    }
    else{
        navigator.clipboard.writeText(text).then(function(){
           alert("Text Copied Successfully!");

        })
        .catch(function(){
            alert("Copy failed!");
        })

        }
    }



function cleartext(){
    document.getElementById("input-text").value="";
    document.getElementById("output").innerText="";
}
