// Interação do presente na página principal.

const giftButton = document.getElementById('giftButton');
const surpriseMessage = document.getElementById('surpriseMessage');
const giftInstruction = document.getElementById('giftInstruction');

if (giftButton && surpriseMessage) {
    giftButton.addEventListener('click', () => {
        surpriseMessage.hidden = false;
        surpriseMessage.classList.add('show');
        giftButton.setAttribute('aria-expanded', 'true');
        giftButton.hidden = true;

        if (giftInstruction) {
            giftInstruction.hidden = true;
        }
    });
}
