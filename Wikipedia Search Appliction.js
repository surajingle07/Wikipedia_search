let searchInputE = document.getElementById("searchInput");
let searchResultsE = document.getElementById("searchResults");
let spinnerE = document.getElementById("spinner");

function createAndAppendSearchResult(result) {
    let {
        title,
        link,
        description
    } = result;
    let resultItemE = document.createElement("div");
    resultItemE.classList.add("result-item");
    searchResultsE.appendChild(resultItemE);

    let titleE = document.createElement("a");
    titleE.href = link;
    titleE.target = "_blank";
    titleE.textContent = title;
    titleE.classList.add("result-title");
    resultItemE.appendChild(titleE);

    let titleBreakE1 = document.createElement("br");
    resultItemE.appendChild(titleBreakE1);
    let urlE = document.createElement("a");
    urlE.href = link;
    urlE.target = "_blank";
    urlE.textContent = link;
    urlE.classList.add("result-url");
    resultItemE.appendChild(urlE);

    let lineBreakE1 = document.createElement("br");
    resultItemE.appendChild(lineBreakE1);

    let descriptionE = document.createElement("p");
    descriptionE.classList.add("line-description");
    descriptionE.textContent = description;
    resultItemE.appendChild(descriptionE);


}

function displayResults(search_results) {
    spinnerE.classList.toggle("d-none");
    for (let result of search_results) {
        createAndAppendSearchResult(result);
    }

}

function searchWikipedia(event) {
    if (event.key === "Enter") {
        spinnerE.classList.toggle("d-none");
        searchResultsE.textContent = "";
        let searchInput = searchInputE.value;
        let url = "https://apis.ccbp.in/wiki-search?search=" + searchInput;
        let options = {
            method: "GET"
        };
        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                let {
                    search_results
                } = jsonData;
                displayResults(search_results);
            })
    }

}
searchInputE.addEventListener("keydown", searchWikipedia);