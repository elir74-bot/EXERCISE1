const questions = [
    {
        question: "מהי הדרישה המרכזית לפטנטביליות של אמצאה?",
        options: ["חדשנות, התקדמות המצאתית ויעילות תעשייתית", "עיצוב יפה ושימושיות", "מחיר נמוך וזמינות", "רישום מהיר במשרד המשפטים"],
        correct: 0
    },
    {
        question: "מהו אורך תקופת ההגנה על פטנט בישראל (מיום ההגשה)?",
        options: ["20 שנה", "10 שנים", "50 שנה", "ללא הגבלה"],
        correct: 0
    },
    {
        question: "מהו 'ידע קוד' (Prior Art)?",
        options: ["כל מידע שהיה נגיש לציבור לפני מועד הבכורה", "קוד תוכנה ישן", "פטנטים שפג תוקפם בלבד", "ספרות מקצועית מאוניברסיטאות בלבד"],
        correct: 0
    },
    {
        question: "מה תפקידו העיקרי של בוחן פטנטים?",
        options: ["לבחון האם האמצאה עומדת בתנאי החוק והתקנות", "לעזור לממציא לשווק את האמצאה", "לכתוב את הבקשה עבור הממציא", "לקבוע את מחיר הפטנט"],
        correct: 0
    },
    {
        question: "מהו 'צעד המצאתי' (Inventive Step)?",
        options: ["התקדמות שאינה מובנת מאליה לבעל מקצוע ממוצע בתחום", "פעולה פיזית של בניית האב-טיפוס", "הגשת הבקשה לרשות הפטנטים", "שלב הייצור ההמוני"],
        correct: 0
    },
    {
        question: "מהי בקשת PCT?",
        options: ["בקשה בינלאומית המאפשרת הגנה במספר מדינות בהליך מאוחד", "בקשה לתיקון טעות סופר", "בקשה להארכת תוקף פטנט", "בקשה לביטול פטנט של מתחרה"],
        correct: 0
    },
    {
        question: "איזה חלק בבקשת הפטנט מגדיר את היקף ההגנה המשפטית?",
        options: ["התביעות (Claims)", "התיאור (Description)", "השרטוטים", "תקציר האמצאה"],
        correct: 0
    },
    {
        question: "מהי 'תקופת חסד' (Grace Period) בהקשר של פרסום מוקדם?",
        options: ["תקופה לפני ההגשה בה פרסום של הממציא לא פוגע בחדשנות (במדינות מסוימות)", "זמן המתנה עד לקבלת אישור סופי", "תקופה בה לא משלמים אגרות", "זמן לתיקון ליקויים בבקשה"],
        correct: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

const welcomeScreen = document.getElementById('welcome-screen');
const quizContainer = document.getElementById('quiz-container');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQSpan = document.getElementById('current-q');
const progressFill = document.getElementById('progress');
const finalScoreSpan = document.getElementById('final-score');
const scoreMessage = document.getElementById('score-message');

function shuffleArray(array) {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    welcomeScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    quizContainer.classList.remove('hidden');
    showQuestion();
}

function showQuestion() {
    answered = false;
    nextBtn.classList.add('hidden');
    const q = questions[currentQuestionIndex];
    questionText.innerText = q.question;
    currentQSpan.innerText = currentQuestionIndex + 1;
    progressFill.style.width = `${((currentQuestionIndex) / questions.length) * 100}%`;

    // Shuffle options and keep track of original index
    const optionsWithIndex = q.options.map((opt, i) => ({ text: opt, originalIndex: i }));
    const shuffledOptions = shuffleArray(optionsWithIndex);

    optionsContainer.innerHTML = '';
    shuffledOptions.forEach(opt => {
        const button = document.createElement('button');
        button.innerText = opt.text;
        button.classList.add('option-btn');
        button.onclick = () => selectOption(button, opt.originalIndex === q.correct);
        optionsContainer.appendChild(button);
    });
}

function selectOption(button, isCorrect) {
    if (answered) return;
    answered = true;

    if (isCorrect) {
        button.classList.add('correct');
        score++;
    } else {
        button.classList.add('wrong');
        // Show correct answer
        Array.from(optionsContainer.children).forEach((btn, index) => {
            const q = questions[currentQuestionIndex];
            // Find which button was the correct one
            // This is a bit tricky because we shuffled. Let's find by text or check again.
            if (q.options[q.correct] === btn.innerText) {
                btn.classList.add('correct');
            }
        });
    }

    Array.from(optionsContainer.children).forEach(btn => btn.classList.add('disabled'));
    nextBtn.classList.remove('hidden');
}

function handleNext() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizContainer.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    const percentage = Math.round((score / questions.length) * 100);
    finalScoreSpan.innerText = percentage;
    
    if (percentage === 100) {
        scoreMessage.innerText = "מעולה! אתם מוכנים להתחיל בעבודה.";
    } else if (percentage >= 70) {
        scoreMessage.innerText = "כל הכבוד! הבנה טובה מאוד של החומר.";
    } else {
        scoreMessage.innerText = "מומלץ לעבור שוב על חומרי ההדרכה ולנסות שנית.";
    }
}

startBtn.onclick = startQuiz;
nextBtn.onclick = handleNext;
restartBtn.onclick = startQuiz;
