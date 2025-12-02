const colorMap = {
  vermelho: "red",
  azul: "blue",
  verde: "green",
  amarelo: "yellow",
  roxo: "purple",
  laranja: "orange",
  rosa: "pink",
  marrom: "brown",
  cinza: "gray",
  preto: "black",
  branco: "white",
}

const colorsInPortuguese = Object.keys(colorMap)

let targetColor = ""
let targetColorHTML = ""
let attemptsLeft = 3

const colorGrid = document.getElementById("color-grid")
const restartButton = document.getElementById("restart-button")
const feedbackElement = document.getElementById("feedback")
const attemptsCountElement = document.getElementById("attempts-count")

function getRandomColor() {
  const randomIndex = Math.floor(Math.random() * colorsInPortuguese.length)
  return colorsInPortuguese[randomIndex]
}

function createColorGrid() {
  colorGrid.innerHTML = ""

  colorsInPortuguese.forEach((colorName) => {
    const colorValue = colorMap[colorName]
    const colorOption = document.createElement("div")
    colorOption.className = "color-option"
    colorOption.style.backgroundColor = colorValue
    colorOption.textContent = colorName
    colorOption.dataset.color = colorName

    colorOption.addEventListener("mouseenter", () => {
      if (!colorOption.classList.contains("disabled")) {
        document.body.style.background = colorValue
      }
    })

    colorOption.addEventListener("mouseleave", () => {
      if (!colorOption.classList.contains("disabled")) {
        document.body.style.background = ""
      }
    })

    colorOption.addEventListener("click", () => {
      if (!colorOption.classList.contains("disabled")) {
        makeGuess(colorName)
      }
    })

    colorGrid.appendChild(colorOption)
  })
}

function initGame() {
  targetColor = getRandomColor()
  targetColorHTML = colorMap[targetColor]
  attemptsLeft = 3

  document.body.style.background = ""
  restartButton.classList.add("hidden")
  feedbackElement.textContent = ""
  feedbackElement.className = "feedback"
  attemptsCountElement.textContent = attemptsLeft

  createColorGrid()
  enableAllColors()
}

function makeGuess(userGuess) {
  if (userGuess === targetColor) {
    handleWin()
  } else {
    handleWrongGuess()
  }
}

function handleWin() {
  document.body.style.background = targetColorHTML
  showFeedback(`🎉 Parabéns! Você acertou! A cor era ${targetColor}!`, "success")
  endGame()
}

function handleWrongGuess() {
  attemptsLeft--
  attemptsCountElement.textContent = attemptsLeft

  if (attemptsLeft > 0) {
    showFeedback(`❌ Errou! Você ainda tem ${attemptsLeft} tentativa${attemptsLeft > 1 ? "s" : ""}.`, "error")
  } else {
    showFeedback(`😢 Fim de jogo! A cor correta era: ${targetColor}`, "error")
    document.body.style.background = targetColorHTML
    endGame()
  }
}

function showFeedback(message, type) {
  feedbackElement.textContent = message
  feedbackElement.className = `feedback ${type}`
}

function disableAllColors() {
  const colorOptions = document.querySelectorAll(".color-option")
  colorOptions.forEach((option) => {
    option.classList.add("disabled")
  })
}

function enableAllColors() {
  const colorOptions = document.querySelectorAll(".color-option")
  colorOptions.forEach((option) => {
    option.classList.remove("disabled")
  })
}

function endGame() {
  disableAllColors()
  restartButton.classList.remove("hidden")
}

restartButton.addEventListener("click", initGame)

initGame()
