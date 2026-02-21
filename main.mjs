import chooseList from './choose.json' with { type: 'json' };
let indexChoose = 0;
let score = 0;
const choose = document.querySelectorAll('.choose');
const scoreTemplate = document.querySelector('.score');
const question = document.querySelector('.question');
const icon = document.querySelector('.icon');

scoreTemplate.textContent = score;

let chooses;
function isChooses() {
    chooses = chooseList[indexChoose];
    choose[0].textContent = `A. ${chooses['choose-a']}`;
    choose[1].textContent = `B. ${chooses['choose-b']}`;
    choose[2].textContent = `C. ${chooses['choose-c']}`;
    choose[3].textContent = `D. ${chooses['choose-d']}`;
}
isChooses();

function empty() {
    choose[0].remove();
    choose[1].remove();
    choose[2].remove();
    choose[3].remove();
}

function grades() {
    switch (question.textContent) {
        case '1/5':
            question.textContent = `${score}/5 - Sangat Jelek`;
            empty();
            break;
        case '2/5':
            question.textContent = `${score}/5 - Jelek`;
            empty();
            break;
        case '3/5':
            question.textContent = `${score}/5 - Lumayan`;
            empty();
            break;
        case '4/5':
            question.textContent = `${score}/5 - Bagus`;
            empty();
            break;
        case '5/5':
            question.textContent = `${score}/5 - Sangat Bagus`;
            empty();
            break;
        default:
            question.textContent = `${score}/5 - Sangat-sangat Jelek`;
            empty();
    }
}

choose[0].addEventListener('click', (event) => {
    event.preventDefault();
    if (indexChoose < 4) {
        indexChoose++;
        isChooses();
        if (chooses === chooseList[1]) {
            score++;
            scoreTemplate.textContent = score;
            icon.textContent = '😁';
        } else {
            icon.textContent = '🥲';
        }
    } else {
        question.textContent = `${score}/5`;
        grades();
    }
});
choose[1].addEventListener('click', (event) => {
    event.preventDefault();
    if (indexChoose < 4) {
        indexChoose++;
        isChooses();
        if (chooses === chooseList[3] || chooses === chooseList[4]) {
            score++;
            scoreTemplate.textContent = score;
            icon.textContent = '😁';
        }else {
            icon.textContent = '🥲';
        }
    } else {
        question.textContent = `${score}/5`;
        grades();
    }
});
choose[2].addEventListener('click', (event) => {
    event.preventDefault();
    if (indexChoose < 4) {
        indexChoose++;
        isChooses();
        if (chooses === chooseList[2]) {
            score++;
            scoreTemplate.textContent = score;
            icon.textContent = '😁';
        }else {
            icon.textContent = '🥲';
        }
    } else {
        question.textContent = `${score}/5`;
        grades();
    }
});
choose[3].addEventListener('click', (event) => {
    event.preventDefault();
    if (indexChoose < 4) {
        indexChoose++;
        isChooses();
        icon.textContent = "🥲"
    } else {
        score++;
        question.textContent = `${score}/5`;
        grades();
        icon.textContent = "😁"
    }
});
