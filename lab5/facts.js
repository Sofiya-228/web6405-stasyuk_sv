const factsBody = document.getElementById("facts-body");
const factsStatus = document.getElementById("facts-status");

async function loadFacts() {
    factsStatus.textContent = "Загрузка…";

    try {
        const response = await fetch("http://127.0.0.1:8000/facts", {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Ошибка HTTP: " + response.status);
        }

        const result = await response.json();

        if (!Array.isArray(result.data)) {
            throw new Error("Сервер должен вернуть массив фактов.");
        }

        factsBody.textContent = "";

        for (let i = 0; i < result.data.length; i++) {
            const fact = result.data[i];

            const row = document.createElement("tr");
            const titleCell = document.createElement("td");
            const textCell = document.createElement("td");

            titleCell.textContent = fact.title;
            textCell.textContent = fact.text;

            row.append(titleCell, textCell);
            factsBody.append(row);
        }

        factsStatus.textContent = "Данные загружены";
    } catch (error) {
        factsStatus.textContent =
            "Не удалось загрузить факты";

        console.error(error);
    }
}
loadFacts();
setInterval(loadFacts, 5 * 60 * 1000);