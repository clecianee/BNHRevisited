
(() => {
  const CHOICES = ["Bear", "Ninja", "Hunter"];

  const BEATS = {
    Bear: "Hunter",
    Hunter: "Ninja",
    Ninja: "Bear",
  };

  const buttons = document.querySelectorAll(".choice-btn");
  const resultsBox = document.getElementById("results");
  const scoreWrap = document.getElementById("score");
  const userWinsEl = document.getElementById("userWins");
  const cpuWinsEl = document.getElementById("cpuWins");
  const againWrap = document.getElementById("againWrap");
  const playAgainBtn = document.getElementById("playAgain");

  let userWins = 0;
  let cpuWins = 0;

  function randomComputerChoice() {
    const idx = Math.floor(Math.random() * CHOICES.length);
    return CHOICES[idx];
  }

  function decideWinner(player, computer) {
    if (player === computer) return "tie";
    return BEATS[player] === computer ? "user" : "computer";
  }

  function showRound(player, computer, outcome) {
    const lines = [];
    lines.push(`You chose <strong>${player}</strong>.`);
    lines.push(`The computer chose <strong>${computer}</strong>.`);

    if (outcome === "tie") {
      lines.push("It's a tie!");
    } else if (outcome === "user") {
      lines.push("You win!");
    } else {
      lines.push("The computer wins!");
    }

    resultsBox.innerHTML = `<p>${lines.join("</p><p>")}</p>`;
    resultsBox.classList.remove("hidden");

    scoreWrap.classList.remove("hidden");
    userWinsEl.textContent = String(userWins);
    cpuWinsEl.textContent = String(cpuWins);

    againWrap.classList.remove("hidden");
  }

  function resetToInitialDisplay() {
    resultsBox.classList.add("hidden");
    scoreWrap.classList.add("hidden");
    againWrap.classList.add("hidden");
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const player = btn.dataset.choice;
      const computer = randomComputerChoice();
      const outcome = decideWinner(player, computer);

      if (outcome === "user") userWins += 1;
      if (outcome === "computer") cpuWins += 1;

      showRound(player, computer, outcome);
    });
  });

  playAgainBtn.addEventListener("click", resetToInitialDisplay);

  resetToInitialDisplay();
})();
