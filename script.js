function addWord() {
    let word = document.forms.input["input-word"].value;
    newWord = document.createElement("li");
    newWord.innerHTML = word;
    document.getElementById("words").appendChild(newWord);
    return 0;
}

function showResult(isFound) {
    let displayItem = document.getElementById("result");
    if (isFound) {
        displayItem.innerHTML = "Word found!";
        displayItem.classList.replace("text-danger", "text-success");
        displayItem.classList.remove("visually-hidden");
    } else {
        displayItem.innerHTML = "Word NOT found!";
        displayItem.classList.replace("text-success", "text-danger");
        displayItem.classList.remove("visually-hidden");
    }
    setTimeout(hideResult, 3000);
}

function hideResult() {
    document.getElementById("result").classList.add("visually-hidden");
}

function searchWord() {
    let wordToFind = document.forms.input["input-word"].value;
    let wordList = document.getElementById("words").getElementsByTagName("li");
    for (let wordItem in wordList) {
        if (wordList[wordItem].innerHTML == wordToFind) {
            showResult(true);
            return;
        }
    }
    showResult(false);
}

