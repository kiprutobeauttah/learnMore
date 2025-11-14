// Flashcard System
class FlashcardDeck {
constructor(cards) {
this.cards = cards;
this.currentIndex = 0;
this.knownCards = [];
this.learningCards = [];
this.unknownCards = [...cards];
this.isFlipped = false;
}

getCurrentCard() {
return this.unknownCards[this.currentIndex] || this.learningCards[0] || null;
}

flipCard() {
this.isFlipped = !this.isFlipped;
const flashcard = document.querySelector('.flashcard');
if (flashcard) {
flashcard.classList.toggle('flipped');
}
}

markAsKnown() {
const card = this.getCurrentCard();
if (card) {
this.knownCards.push(card);
this.removeFromCurrent();
this.nextCard();
}
}

markAsLearning() {
const card = this.getCurrentCard();
if (card) {
this.learningCards.push(card);
this.removeFromCurrent();
this.nextCard();
}
}

markAsUnknown() {
this.nextCard();
}

removeFromCurrent() {
if (this.unknownCards.length > 0) {
this.unknownCards.splice(this.currentIndex, 1);
} else if (this.learningCards.length > 0) {
this.learningCards.splice(0, 1);
}
}

nextCard() {
this.isFlipped = false;
const flashcard = document.querySelector('.flashcard');
if (flashcard) {
flashcard.classList.remove('flipped');
}
this.updateDisplay();
}

updateDisplay() {
const card = this.getCurrentCard();
if (!card) {
this.showCompletion();
return;
}

document.querySelector('.flashcard-front .flashcard-content').innerHTML = card.question;
document.querySelector('.flashcard-back .flashcard-content').innerHTML = card.answer;
this.updateProgress();
}

updateProgress() {
const total = this.cards.length;
const completed = this.knownCards.length;
const percentage = (completed / total) * 100;

document.querySelector('.progress-fill').style.width = percentage + '%';
document.querySelector('.progress-text').textContent = 
`${completed} / ${total} cards mastered (${Math.round(percentage)}%)`;
}

showCompletion() {
const container = document.querySelector('.flashcard-container');
container.innerHTML = `
<div style="text-align:center; padding:60px 20px;">
<i class="fas fa-trophy" style="font-size:5rem; color:#fbbf24; margin-bottom:20px;"></i>
<h2 style="color:#059669; margin-bottom:15px;">Congratulations!</h2>
<p style="font-size:1.2rem; margin-bottom:30px;">You've completed all flashcards in this deck!</p>
<button onclick="location.reload()" class="flashcard-btn btn-know">
<i class="fas fa-redo"></i> Review Again
</button>
</div>
`;
}
}

// Initialize flashcard deck
function initFlashcards(cards) {
const deck = new FlashcardDeck(cards);
deck.updateDisplay();

// Event listeners
document.querySelector('.flashcard').addEventListener('click', () => deck.flipCard());
document.querySelector('.btn-know').addEventListener('click', () => deck.markAsKnown());
document.querySelector('.btn-learning').addEventListener('click', () => deck.markAsLearning());
document.querySelector('.btn-unknown').addEventListener('click', () => deck.markAsUnknown());

return deck;
}
