const cards = document.querySelectorAll('.flip-card');

let firstCard = null;
let secondCard = null;
let lockBoard = false;

cards.forEach(card => {
    card.addEventListener('click', () => {
        if (lockBoard) return;
        if (card === firstCard) return;
        if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

        card.classList.add('flipped');  // <-- this was missing!

        if (!firstCard) {
            // first card flipped
            firstCard = card;
        } else {
            // second card flipped
            secondCard = card;
            lockBoard = true;        // prevents a sneaky 3rd click
            checkForMatch();
        }
    });
});




//Match function
function checkForMatch() {
    const isMatch = firstCard.dataset.card === secondCard.dataset.card;

    if (isMatch) {
        disableCards();
    } else {
        unflipCards();
    }
}


function disableCards() {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    resetBoard();
}

function unflipCards() {
    setTimeout(() => {
        firstCard.classList.remove('flipped');
        secondCard.classList.remove('flipped');
        resetBoard();
    }, 800); // 0.8s feels snappy; keep 1000ms if you prefer
}


function resetBoard() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
}

