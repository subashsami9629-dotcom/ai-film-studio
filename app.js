const $ = id => document.getElementById(id);

// ===============================
// TAB NAVIGATION
// ===============================

document.querySelectorAll(".tab").forEach(button => {
    button.addEventListener("click", function () {

        document.querySelectorAll(".tab, .panel").forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

        const panel = $(this.dataset.tab);

        if (panel) {
            panel.classList.add("active");
        }
    });
});

// ===============================
// CHARACTER CONSISTENCY
// ===============================

function getCharacterConsistency() {

    let character = null;

    try {
        character = JSON.parse(
            localStorage.getItem("aiFilmCharacter")
        );
    } catch (error) {
        character = null;
    }

    if (!character) return "";

    return `
CHARACTER CONSISTENCY RULES:

Character Name: ${character.name}
Age: ${character.age}
Gender: ${character.gender}
Face: ${character.face}
Hair: ${character.hair}
Costume: ${character.costume}
Description: ${character.description}

IMPORTANT:
Maintain the same character identity,
same facial features, same hairstyle,
same costume and same overall appearance
in every scene.
Do not change the character's face.
`;
}
// ===============================
// CHARACTER STUDIO
// ===============================

let characterImageData = "";

const characterImage = $("characterImage");
const characterPreview = $("characterPreview");

function showCharacterImage(data) {

    characterPreview.innerHTML = "";

    if (!data) {
        characterPreview.textContent =
            "🎭 Character Image Preview";
        return;
    }

    const img = document.createElement("img");

    img.src = data;
    img.alt = "Character Preview";

    img.style.width = "100%";
    img.style.maxWidth = "300px";
    img.style.height = "auto";
    img.style.display = "block";
    img.style.margin = "auto";
    img.style.borderRadius = "12px";

    img.onerror = function () {
        characterPreview.textContent =
            "Image Preview Failed!";
    };

    characterPreview.appendChild(img);
}


// IMAGE UPLOAD

characterImage.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    characterPreview.innerHTML = "Loading Image...";

    const previewURL = URL.createObjectURL(file);

    const img = document.createElement("img");



    img.style.width = "100%";
    img.style.maxWidth = "300px";
    img.style.height = "auto";
    img.style.display = "block";
    img.style.margin = "auto";
    img.style.borderRadius = "12px";

    img.onload = function () {

        characterPreview.innerHTML = "";
        characterPreview.appendChild(img);

        URL.revokeObjectURL(previewURL);

    };

    img.onerror = function () {

        characterPreview.textContent =
            "Image Preview Failed!";

        URL.revokeObjectURL(previewURL);

    };
img.src = previewURL;
    const reader = new FileReader();

    reader.onload = function (event) {
        characterImageData = event.target.result;
    };

    reader.onerror = function () {
        alert("Image loading failed!");
    };

    reader.readAsDataURL(file);

});


// SAVE CHARACTER

$("saveCharacter").addEventListener("click", function () {

    const character = {

        name: $("characterName").value,
        age: $("characterAge").value,
        gender: $("characterGender").value,
        face: $("characterFace").value,
        hair: $("characterHair").value,
        costume: $("characterCostume").value,
        description: $("characterDescription").value,
        image: characterImageData

    };

    if (!character.name.trim()) {
        alert("முதலில் Character Name உள்ளிடுங்கள்.");
        return;
    }

    try {

        localStorage.setItem(
            "aiFilmCharacter",
            JSON.stringify(character)
        );

        alert("Character Successfully Saved! 🎉");

    } catch (error) {

        alert("Storage Full! சிறிய Image தேர்வு செய்யுங்கள்.");

    }

});


// LOAD SAVED CHARACTER

try {

    const savedCharacter =
        localStorage.getItem("aiFilmCharacter");

    if (savedCharacter) {

        const c = JSON.parse(savedCharacter);

        $("characterName").value = c.name || "";
        $("characterAge").value = c.age || "";
        $("characterGender").value = c.gender || "Male";
        $("characterFace").value = c.face || "";
        $("characterHair").value = c.hair || "Short Hair";
        $("characterCostume").value = c.costume || "Casual Dress";
        $("characterDescription").value = c.description || "";

        characterImageData = c.image || "";

        showCharacterImage(characterImageData);

    }

} catch (error) {

    console.log("Character loading failed", error);

}


// ===============================
// SCENE BUILDER
// ===============================

let scenes = [];

function renderScenes() {

    const box = $("sceneList");

    box.innerHTML = "";

    if (!scenes.length) {
        box.innerHTML =
            '<div class="empty">இன்னும் காட்சிகள் இல்லை.</div>';
        return;
    }

    scenes.forEach((scene, index) => {

        const div = document.createElement("div");
        div.className = "scene";

        const title = document.createElement("b");
        title.textContent = `Scene ${index + 1}`;

        // Scene Name
        const name = document.createElement("input");
        name.value = scene.name;
        name.placeholder = "Scene title";

        // Story Prompt
        const prompt = document.createElement("textarea");
        prompt.rows = 3;
        prompt.value = scene.prompt;
        prompt.placeholder = "Scene story and action";

        // Image Prompt
        const imageLabel = document.createElement("b");
        imageLabel.textContent = "🖼️ AI Image Prompt";

        const imagePrompt = document.createElement("textarea");
        imagePrompt.rows = 6;
        imagePrompt.value = scene.imagePrompt || "";
        imagePrompt.placeholder = "Generated Image Prompt";

        // Generate Button
        const generate = document.createElement("button");
        generate.className = "primary";
        generate.textContent = "🎨 Generate Image Prompt";

        generate.onclick = function () {

            const character = getCharacterConsistency();

            scene.imagePrompt = `
Create a highly realistic cinematic movie image.

SCENE:
${scene.name}

STORY:
${scene.prompt}

VISUAL STYLE:
Professional film cinematography,
realistic environment, detailed background,
natural lighting, cinematic composition,
high quality, realistic textures.

CAMERA:
Choose a suitable cinematic camera angle,
lens and framing for this scene.

CHARACTER CONSISTENCY:
${character || "Maintain consistent character appearance."}

IMPORTANT:
Keep the character's face, hairstyle,
costume and physical appearance consistent.
Do not change character identity.
`;

            imagePrompt.value = scene.imagePrompt;

        };

        // Copy Button
        const copy = document.createElement("button");
        copy.className = "secondary";
        copy.textContent = "📋 Copy Image Prompt";

        copy.onclick = async function () {

            if (!scene.imagePrompt) {
                alert("முதலில் Generate Image Prompt அழுத்துங்கள்.");
                return;
            }

            try {
                await navigator.clipboard.writeText(
                    scene.imagePrompt
                );

                alert("Image Prompt Copied! 🎉");

            } catch (error) {
                imagePrompt.focus();
                imagePrompt.select();
                alert("Prompt-ஐ Select செய்து Copy செய்யுங்கள்.");
            }

        };

        // Remove Button
        const remove = document.createElement("button");
        remove.className = "secondary";
        remove.textContent = "Remove Scene";

        name.oninput = e => {
            scene.name = e.target.value;
        };

        prompt.oninput = e => {
            scene.prompt = e.target.value;
        };

        imagePrompt.oninput = e => {
            scene.imagePrompt = e.target.value;
        };

        remove.onclick = function () {
            scenes.splice(index, 1);
            renderScenes();
        };

        div.append(
            title,
            name,
            prompt,
            imageLabel,
            imagePrompt,
            generate,
            copy,
            remove
        );

        box.appendChild(div);

    });

}

    const box = $("sceneList");

    box.innerHTML = "";

    if (!scenes.length) {

        box.innerHTML =
            '<div class="empty">இன்னும் காட்சிகள் இல்லை.</div>';

        return;
    }

    scenes.forEach((scene, index) => {

        const div = document.createElement("div");

        div.className = "scene";

        const title = document.createElement("b");

        title.textContent = `Scene ${index + 1}`;

        const name = document.createElement("input");

        name.value = scene.name;

        name.placeholder = "Scene title";

        const prompt = document.createElement("textarea");

        prompt.rows = 3;

        prompt.value = scene.prompt;

        prompt.placeholder = "Visual prompt / action / camera angle";

        const remove = document.createElement("button");

        remove.className = "secondary";

        remove.textContent = "Remove scene";

        name.oninput = e => {
            scene.name = e.target.value;
        };

        prompt.oninput = e => {
            scene.prompt = e.target.value;
        };

        remove.onclick = () => {

            scenes.splice(index, 1);

            renderScenes();

        };

        div.append(title, name, prompt, remove);

        box.appendChild(div);

    });

}


// ADD SCENE

$("addScene").onclick = function () {

    scenes.push({

        name: $("sceneName").value ||
            `Scene ${scenes.length + 1}`,

        prompt: ""

    });

    $("sceneName").value = "";

    renderScenes();

};


// MAKE SCENES - AUTOMATIC STORY ARRANGEMENT

$("makeScenes").onclick = function () {

    const story = $("story").value.trim();

    if (!story) {
        alert("முதலில் கதையை எழுதுங்கள்.");
        return;
    }

    const duration = $("duration").value;

    const maxScenes =
        duration === "10 minutes" ? 10 :
        duration === "3 minutes" ? 3 : 1;

    // Split story into sentences and paragraphs

    const storyParts = story
        .replace(/\n+/g, ". ")
        .split(/(?<=[.!?।])\s+/)
        .map(part => part.trim())
        .filter(part => part.length > 0);

    if (!storyParts.length) {
        alert("கதையை மீண்டும் சரிபார்க்கவும்.");
        return;
    }

    // Decide scene count

    const sceneCount = Math.min(
        maxScenes,
        storyParts.length
    );

    // Automatically arrange story scenes

    scenes = [];

    for (let i = 0; i < sceneCount; i++) {

        const start = Math.floor(
            i * storyParts.length / sceneCount
        );

        const end = Math.floor(
            (i + 1) * storyParts.length / sceneCount
        );

        const sceneStory = storyParts
            .slice(start, end)
            .join(" ");

        scenes.push({

            name: `Scene ${i + 1}`,

            prompt: `
SCENE ${i + 1}

STORY:
${sceneStory}

VISUAL DIRECTION:
Show the events in the correct story order.
Create suitable character actions,
background, location, camera movement
and cinematic lighting.

${getCharacterConsistency()}
`
        });

    }

    renderScenes();

    document.querySelector(
        '[data-tab="scenes"]'
    ).click();

    alert("Automatic Scenes Created Successfully! 🎬");

};

// ===============================
// TAMIL VOICE
// ===============================

function loadVoices() {

    if (!("speechSynthesis" in window)) return;

    const list = speechSynthesis.getVoices();

    $("voiceSelect").innerHTML =
        '<option value="">Default available voice</option>';

    list
        .filter(voice =>
            voice.lang.toLowerCase().startsWith("ta")
        )
        .forEach(voice => {

            const option = document.createElement("option");

            option.value = voice.name;

            option.textContent =
                `${voice.name} (${voice.lang})`;

            $("voiceSelect").appendChild(option);

        });

    $("voiceStatus").textContent =
        list.some(v => v.lang.toLowerCase().startsWith("ta"))
            ? "Tamil voice கிடைத்துள்ளது."
            : "Tamil voice கிடைக்கவில்லை. Android settings-ல் Tamil voice நிறுவுங்கள்.";

}

if ("speechSynthesis" in window) {

    loadVoices();

    speechSynthesis.onvoiceschanged = loadVoices;

}


$("speak").onclick = function () {

    if (!("speechSynthesis" in window)) {

        alert("Text-to-Speech not supported.");

        return;
    }

    const text = $("voiceText").value.trim();

    if (!text) {

        alert("முதலில் உரையை உள்ளிடுங்கள்.");

        return;
    }

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "ta-IN";

    utterance.rate = Number($("rate").value);

    const voice = speechSynthesis.getVoices()
        .find(v => v.name === $("voiceSelect").value);

    if (voice) {
        utterance.voice = voice;
    }

    speechSynthesis.speak(utterance);

};


$("stopSpeak").onclick = function () {

    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
    }

};


// ===============================
// VIDEO CLIPS
// ===============================

$("clips").onchange = function (event) {

    const box = $("clipList");

    box.innerHTML = "";

    Array.from(event.target.files).forEach(file => {

        const div = document.createElement("div");

        div.className = "clip";

        div.textContent =
            `🎞️ ${file.name} · ${(file.size / 1048576).toFixed(1)} MB`;

        box.appendChild(div);

    });

};


// ===============================
// PROJECT EXPORT
// ===============================

$("saveProject").onclick = function () {

    let character = null;

    try {

        character = JSON.parse(
            localStorage.getItem("aiFilmCharacter")
        );

    } catch (error) {

        character = null;

    }

    const data = {

        title: $("title").value,

        story: $("story").value,

        duration: $("duration").value,

        genre: $("genre").value,

        scenes: scenes,

        character: character,

        exportQuality: $("quality").value

    };

    const blob = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "ai-film-studio-project.json";

    link.click();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

};


// ===============================
// INSTALL APP
// ===============================

let installPrompt;

$("installBtn").onclick = async function () {

    if (installPrompt) {

        installPrompt.prompt();

        await installPrompt.userChoice;

        installPrompt = null;

        $("installBtn").hidden = true;

    }

};

window.addEventListener("beforeinstallprompt", event => {

    event.preventDefault();

    installPrompt = event;

    $("installBtn").hidden = false;

});


// ===============================
// SERVICE WORKER
// ===============================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker
            .register("./sw.js")
            .catch(error => {
                console.log("Service Worker Error", error);
            });

    });

}
