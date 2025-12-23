
const extractText = () => {
    const inputFile = document.getElementById("imageInput");
    const outputDiv = document.getElementById("output");

    const imagesFile = inputFile.files[0];
    if (!imagesFile) {
        outputDiv.innerText = "Please select an image file..."
        return;
    }

    Tesseract.recognize(
        imagesFile,
        "eng"
    ).then((data) => {
        outputDiv.innerText = data.data.text
    }).catch((error) => {
        console.error("Error", error)
        outputDiv.innerText = "Error"
    })
}