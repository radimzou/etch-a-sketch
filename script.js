'use-strict'

const bodyEl = document.querySelector('body')
const gridContainerEl = document.querySelector('.grid-container')
const defineGridBtnEl = document.querySelector('.define-grid')
const gridRowEl = document.createElement('div')

const createColums = (gridDimensionPar) => {
    const gridRowEl = document.createElement('div')
    gridRowEl.classList.add('grid-row-container')
    gridContainerEl.appendChild(gridRowEl)
    
    for (let i=0; i<gridDimensionPar; i++) {
        const gridColumnEl = document.createElement('div')
        gridColumnEl.classList.add('grid-item')
        gridColumnEl.style.backgroundColor = "white"
        
        gridRowEl.appendChild(gridColumnEl)
    }
}

const createGrid = (gridDimensionPar) => {
    for (let i=0; i<gridDimensionPar; i++) {
        createColums(gridDimensionPar)
    }
    (gridDimensionPar === 0) ? gridContainerEl.style.borderColor = '#ffffffff' : gridContainerEl.style.borderColor = '#286730ff'
}

const deleteGrid = () => {
    while (gridContainerEl.hasChildNodes()) {
        gridContainerEl.removeChild(gridContainerEl.firstChild);
    }
}

const defineGrid = () => {
    deleteGrid()

    let gridDimension = parseInt(prompt("How big should this grid be?"), 10) || 0
    
    createGrid(gridDimension)
}

defineGridBtnEl.addEventListener('click', defineGrid)

gridContainerEl.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("grid-item")) {
        const itemColor = getComputedStyle(e.target).backgroundColor
        
        let [redColor, greenColor, blueColor] = itemColor.match(/\d+/g).map(Number); 
        redColor -= 10
        greenColor -= 10
        blueColor -= 10

        e.target.style.backgroundColor = `rgb(${redColor}, ${greenColor}, ${blueColor})`
    }
});