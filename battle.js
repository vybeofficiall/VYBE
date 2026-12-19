
const voteA = document.getElementById("voteA");
const voteB = document.getElementById("voteB");

const resultA = document.getElementById("resultA");
const resultB = document.getElementById("resultB");

const message = document.getElementById("battleMessage");

let hasVoted = false;

function vote(choice) {
    if (hasVoted) {
        return;
    }

    hasVoted = true;

    if (choice === "A") {
        resultA.textContent = "1 deneme oyu";
        resultB.textContent = "0 deneme oyu";
        message.textContent = "A şarkısını seçtin! Seçimin kaydedilmedi, bu sadece bir demo.";
    } else {
        resultA.textContent = "0 deneme oyu";
        resultB.textContent = "1 deneme oyu";
        message.textContent = "B şarkısını seçtin! Seçimin kaydedilmedi, bu sadece bir demo.";
    }

    voteA.disabled = true;
    voteB.disabled = true;
}

voteA.addEventListener("click", function () {
    vote("A");
});

voteB.addEventListener("click", function () {
    vote("B");
});
