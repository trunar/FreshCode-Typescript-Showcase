enum Colors {
    Red = "#ff000050",
    Green = "#00ff0050",
    Blue = "#0000ff50"
}

let userName: string = "Андрію";
let userAge: number = 22;

function greet(name: string, age: number, hobby: string, experience: number): string {
    let experienceMessage: string;

    if (experience > 5)         experienceMessage = `Вау, ти справжній експерт у ${hobby}!`;
    else if (experience >= 1)   experienceMessage = `Чудово, ти вже маєш досвід у ${hobby}.`;
    else                        experienceMessage = `Все попереду! Починати нове хобі – це цікаво.`;

    return `Привіт, ${name}! Тобі ${age} роки. Твоє хобі – ${hobby}. ${experienceMessage}`;
}

const executeButton = document.getElementById("execute") as HTMLButtonElement;
executeButton.addEventListener("click", () => {
    const resultDiv = document.getElementById("result") as HTMLDivElement;
    const colorSelect = document.getElementById("colorSelect") as HTMLSelectElement;
    const hobbyInput = document.getElementById("hobbyInput") as HTMLInputElement;
    const experienceInput = document.getElementById("experienceInput") as HTMLInputElement;

    const hobby = hobbyInput.value || "щось цікаве";
    const experience = parseInt(experienceInput.value) || 0;

    resultDiv.innerHTML = `<p>${greet(userName, userAge, hobby, experience)}</p>`;

    let colorsListHTML = "<ul>";
    for (const color in Colors)
        colorsListHTML += `<li>${Colors[color as keyof typeof Colors]}</li>`;
    
    colorsListHTML += "</ul>";

    resultDiv.innerHTML += colorsListHTML;

    const selectedColor = colorSelect.value as keyof typeof Colors;
    document.body.style.backgroundColor = Colors[selectedColor];
});
