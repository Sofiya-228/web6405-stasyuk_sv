class Feedback {
    constructor(name, email, wantsFacts) {
        this.name = name;
        this.email = email;
        this.wantsFacts = wantsFacts;
    }

    print() {
        console.log(
            `Обратная связь
Имя: ${this.name}
Почта: ${this.email}
Хочет больше фактов: ${this.wantsFacts ? "Да" : "Нет"}`
        );
    }
}

const form = document.getElementById("feedback-form");

const nameInput = document.getElementById("reader-name");
const emailInput = document.getElementById("reader-email");
const interestInput = document.getElementById("reader-interest");

const nameHint = document.getElementById("reader-name-hint");
const emailHint = document.getElementById("reader-email-hint");
const feedbackStatus = document.getElementById("feedback-status");

function validateName() {
    nameHint.textContent = "";

    if (nameInput.value.trim().length < 2) {
        nameHint.textContent = "Введите имя: не менее двух символов.";
        return false;
    }

    return true;
}

function validateEmail() {
    emailHint.textContent = "";

    if (!emailInput.validity.valid) {
        emailHint.textContent = "Введите корректную электронную почту.";
        return false;
    }

    return true;
}

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const nameIsValid = validateName();
    const emailIsValid = validateEmail();

    if (!nameIsValid || !emailIsValid) {
        feedbackStatus.textContent = "Исправьте ошибки в форме.";
        return;
    }

    const feedback = new Feedback(
        nameInput.value.trim(),
        emailInput.value.trim(),
        interestInput.checked
    );

    feedback.print();

    feedbackStatus.textContent = "Отправка…";

    try {
        const response = await fetch("http://127.0.0.1:8000/feedback", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(feedback)
        });

        if (!response.ok) {
            throw new Error("Ошибка HTTP: " + response.status);
        }

        const result = await response.json();

        feedbackStatus.textContent = result.message;
    } catch (error) {
        feedbackStatus.textContent =
            "Не удалось отправить данные";

        console.error(error);
    }
});