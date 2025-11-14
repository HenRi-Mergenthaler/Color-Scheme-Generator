const seedColorPicker = document.getElementById("seed-color-input")
const schemeThemeSelector = document.getElementById("scheme-theme-select")
const getColorSchemeBtn = document.getElementById("color-scheme-btn")
const colorsContainer = document.getElementById("color-container")

//Event Listeners
getColorSchemeBtn.addEventListener("click", () => {
    const schemeParam = schemeThemeSelector.value
    const seedColor = seedColorPicker.value.slice(1)
    fetch(`https://www.thecolorapi.com/scheme?hex=${seedColor}&count=5&mode=${schemeParam}`)
    .then(res => res.json())
    .then(data => renderColors(data.colors))
    .catch(error => console.log(error))
})

function renderColors(colorsObj) {
    console.log(colorsObj)
    let htmlSnippet = ""
    colorsObj.forEach( obj => {
        htmlSnippet += `
            <div class="color-column">
                <div class="color-background" style="background-color: ${obj.hex.value};"></div>
                <h3>#${obj.hex.value}</h3>
            </div>
        `
    })
    colorsContainer.innerHTML = htmlSnippet
}