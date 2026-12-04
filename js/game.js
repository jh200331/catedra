const screens = {
    home: document.getElementById("home"),
    game: document.getElementById("game"),
    end: document.getElementById("end")
};

let player = "Líder";
let index = 0;
let score = 0;
let stats = { trust: 70, motivation: 70, results: 70 };
let answered = false;
let currentChoices = [];

const clamp = number => Math.max(0, Math.min(100, number));
const maxScore = MISSIONS.reduce((total, mission) => {
    const missionMax = Math.max(...mission.choices.map(choice => choice.score));
    return total + missionMax;
}, 0);

document.getElementById("max-score").textContent = maxScore;

function shuffle(items) {
    const shuffled = [...items];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[randomIndex]] =
            [shuffled[randomIndex], shuffled[index]];
    }

    return shuffled;
}

function show(screenName) {
    Object.values(screens).forEach(screen => {
        screen.classList.remove("active");
    });

    screens[screenName].classList.add("active");
}

function update() {
    Object.keys(stats).forEach(key => {
        stats[key] = clamp(stats[key]);
        document.getElementById(key).textContent = stats[key] + "%";
        document.getElementById(key + "bar").style.width = stats[key] + "%";
    });
}

document.getElementById("start").onclick = () => {
    player = document.getElementById("name").value.trim() || "Líder";
    index = 0;
    score = 0;
    stats = { trust: 70, motivation: 70, results: 70 };

    show("game");
    render();
};

function render() {
    answered = false;

    const mission = MISSIONS[index];
    document.getElementById("mission").textContent =
        `PREGUNTA ${index + 1} / ${MISSIONS.length}`;
    document.getElementById("score").textContent = score;
    document.getElementById("progress").style.width =
        (index / MISSIONS.length) * 100 + "%";
    document.getElementById("icon").textContent = mission.icon;
    document.getElementById("category").textContent =
        `NIVEL ${mission.level} · ${mission.category}`;
    document.getElementById("title").textContent = mission.title;
    document.getElementById("story").textContent = mission.text;

    const choicesBox = document.getElementById("choices");
    choicesBox.innerHTML = "";
    currentChoices = shuffle(mission.choices);

    currentChoices.forEach((choice, choiceIndex) => {
        const button = document.createElement("button");
        button.className = "choice";

        const letter = document.createElement("span");
        letter.textContent = String.fromCharCode(65 + choiceIndex);

        const text = document.createElement("span");
        text.textContent = choice.text;

        button.append(letter, text);
        button.onclick = () => choose(choiceIndex);
        choicesBox.append(button);
    });

    document.getElementById("feedback").classList.add("hidden");
    document.getElementById("next").classList.add("hidden");
    update();
}

function choose(choiceIndex) {
    if (answered) {
        return;
    }

    answered = true;

    const choice = currentChoices[choiceIndex];
    score += choice.score;

    Object.keys(stats).forEach(key => {
        stats[key] += choice.stats[key] || 0;
    });

    update();
    document.getElementById("score").textContent = score;

    document.querySelectorAll(".choice").forEach((button, buttonIndex) => {
        button.disabled = true;

        if (buttonIndex === choiceIndex) {
            button.classList.add(choice.score >= 15 ? "good" : "bad");
        }
    });

    const feedback = document.getElementById("feedback");
    const feedbackTitle = choice.score >= 15
        ? "¡BUENA DECISIÓN!"
        : "OPORTUNIDAD DE APRENDIZAJE";
    feedback.innerHTML = `<b>${feedbackTitle}</b>${choice.feedback}`;
    feedback.classList.remove("hidden");

    const nextButton = document.getElementById("next");
    nextButton.classList.remove("hidden");
    nextButton.textContent = index === MISSIONS.length - 1
        ? "VER INFORME FINAL →"
        : "SIGUIENTE MISIÓN →";
}

document.getElementById("next").onclick = () => {
    index += 1;

    if (index < MISSIONS.length) {
        render();
    } else {
        finish();
    }
};

function finish() {
    show("end");
    document.getElementById("progress").style.width = "100%";
    document.getElementById("endtitle").textContent =
        `¡Misión cumplida, ${player}!`;
    document.getElementById("finalscore").textContent = score;
    document.getElementById("ftrust").textContent = stats.trust + "%";
    document.getElementById("fmotivation").textContent = stats.motivation + "%";
    document.getElementById("fresults").textContent = stats.results + "%";

    const average = (stats.trust + stats.motivation + stats.results) / 3;
    let rank;
    let copy;
    let lesson;

    if (average >= 82) {
        rank = "LÍDER INSPIRADOR";
        copy = "Has guiado al equipo con confianza, motivación y enfoque.";
        lesson = "Fortaleza: construyes relaciones, impulsas la participación y conviertes retos en oportunidades.";
    } else if (average >= 65) {
        rank = "LÍDER EN DESARROLLO";
        copy = "Tu equipo avanzó y tiene bases positivas para crecer.";
        lesson = "Reflexiona sobre las decisiones negativas y piensa cómo abordarías esas situaciones.";
    } else {
        rank = "LÍDER EN FORMACIÓN";
        copy = "El reto te mostró que liderar requiere escuchar, analizar y actuar.";
        lesson = "Aprendizaje: fortalece la comunicación, la empatía y la planificación. ¡Puedes intentarlo de nuevo!";
    }

    document.getElementById("rank").textContent = rank;
    document.getElementById("endcopy").textContent = copy;
    document.getElementById("lesson").textContent = lesson;
}

document.getElementById("again").onclick = () => show("home");
