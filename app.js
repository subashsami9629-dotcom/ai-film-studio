const $=id=>document.getElementById(id);
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab,.panel').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(b.dataset.tab).classList.add('active')}));
let scenes=[];
function renderScenes(){const box=$('sceneList');box.innerHTML='';if(!scenes.length){box.innerHTML='<div class="empty">இன்னும் காட்சிகள் இல்லை.</div>';return;}scenes.forEach((s,i)=>{const d=document.createElement('div');d.className='scene';d.innerHTML=`<b>Scene ${i+1}</b><input aria-label="Scene title" value="${s.name.replaceAll('"','&quot;')}" placeholder="Scene title"><textarea rows="3" placeholder="Visual prompt / action / camera angle">${s.prompt||''}</textarea><button class="secondary">Remove scene</button>`;const inputs=d.querySelectorAll('input,textarea');inputs[0].oninput=e=>s.name=e.target.value;inputs[1].oninput=e=>s.prompt=e.target.value;d.querySelector('button').onclick=()=>{scenes.splice(i,1);renderScenes()};box.append(d)})}
$('addScene').onclick=()=>{scenes.push({name:$('sceneName').value||`Scene ${scenes.length+1}`,prompt:''});$('sceneName').value='';renderScenes()};
$('makeScenes').onclick=()=>{const n=$('duration').value==='10 minutes'?10:$('duration').value==='3 minutes'?3:1;const story=$('story').value.trim();if(!story){alert('முதலில் கதையின் கருத்தை எழுதுங்கள்.');return;}scenes=Array.from({length:n},(_,i)=>({name:`Scene ${i+1} — ${Math.round((i/n)*100)}%`,prompt:`${story}\\nகாட்சி ${i+1}: முக்கிய செயல், இடம், கதாபாத்திரம், camera movement மற்றும் lighting விவரங்களை எழுதுங்கள்.`}));renderScenes();document.querySelector('[data-tab="scenes"]').click()};
function loadVoices(){if(!('speechSynthesis'in window))return;const list=speechSynthesis.getVoices();$('voiceSelect').innerHTML='<option value="">Default available voice</option>';list.filter(v=>v.lang.toLowerCase().startsWith('ta')).forEach(v=>{const o=document.createElement('option');o.value=v.name;o.textContent=`${v.name} (${v.lang})`; $('voiceSelect').append(o)});$('voiceStatus').textContent=list.some(v=>v.lang.toLowerCase().startsWith('ta'))?'Tamil voice கிடைத்துள்ளது.':'இந்த browser-ல் Tamil voice பட்டியலில் இல்லை. Android Text-to-Speech settings-ல் Tamil voice நிறுவிப் பாருங்கள்.'}
if('speechSynthesis'in window){loadVoices();speechSynthesis.onvoiceschanged=loadVoices;}
$('speak').onclick=()=>{if(!('speechSynthesis'in window)){alert('இந்த browser Text-to-Speech ஆதரிக்கவில்லை.');return;}const text=$('voiceText').value.trim();if(!text){alert('முதலில் உரையை உள்ளிடுங்கள்.');return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ta-IN';u.rate=Number($('rate').value);const v=speechSynthesis.getVoices().find(x=>x.name===$('voiceSelect').value);if(v)u.voice=v;speechSynthesis.speak(u)};
$('stopSpeak').onclick=()=>speechSynthesis?.cancel();
$('clips').onchange=e=>{const box=$('clipList');box.innerHTML='';[...e.target.files].forEach(f=>{const d=document.createElement('div');d.className='clip';d.textContent=`🎞️ ${f.name} · ${(f.size/1048576).toFixed(1)} MB`;box.append(d)})};
$('saveProject').onclick = () => {

    let character = null;

    try {
        character = JSON.parse(
            localStorage.getItem("aiFilmCharacter")
        );
    } catch (error) {
        character = null;
    }

    const data = {
        title: $('title').value,
        story: $('story').value,
        duration: $('duration').value,
        genre: $('genre').value,
        scenes: scenes,
        character: character,
        exportQuality: $('quality').value
    };

    const blob = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: 'application/json' }
    );

    const a = document.createElement('a');
    const url = URL.createObjectURL(blob);

    a.href = url;
    a.download = 'ai-film-studio-project.json';
    a.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
};
let installPrompt;$('installBtn').onclick=async()=>{if(installPrompt){installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$('installBtn').hidden=true}};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;$('installBtn').hidden=false});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
// CHARACTER STUDIO

let characterImageData = "";

const characterImage = document.getElementById("characterImage");
const characterPreview = document.getElementById("characterPreview");

function showCharacterImage(data) {
    characterPreview.innerHTML = "";

    if (!data) {
        characterPreview.textContent = "🎭 Character Image Preview";
        return;
    }

    const img = document.createElement("img");
    img.src = data;
    img.alt = "Character Preview";
    img.style.width = "100%";
    img.style.maxWidth = "300px";
    img.style.borderRadius = "12px";

    characterPreview.appendChild(img);
}

// Image Preview
characterImage.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function (e) {
        const img = new Image();

        img.onload = function () {
            const canvas = document.createElement("canvas");
            const maxSize = 700;

            let width = img.width;
            let height = img.height;

            if (width > height && width > maxSize) {
                height *= maxSize / width;
                width = maxSize;
            } else if (height > maxSize) {
                width *= maxSize / height;
                height = maxSize;
            }

            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);

            characterImageData =
                canvas.toDataURL("image/jpeg", 0.7);

            showCharacterImage(characterImageData);
        };

        img.src = e.target.result;
    };

    reader.readAsDataURL(file);
});

// Save Character
document.getElementById("saveCharacter").onclick = function () {

    const character = {
        name: document.getElementById("characterName").value,
        age: document.getElementById("characterAge").value,
        gender: document.getElementById("characterGender").value,
        face: document.getElementById("characterFace").value,
        hair: document.getElementById("characterHair").value,
        costume: document.getElementById("characterCostume").value,
        description: document.getElementById("characterDescription").value,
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
        alert("Storage Full! சிறிய Image ஒன்றைத் தேர்வு செய்யுங்கள்.");
    }
};

// Load Saved Character
const savedCharacter = localStorage.getItem("aiFilmCharacter");

if (savedCharacter) {
    try {
        const c = JSON.parse(savedCharacter);

        document.getElementById("characterName").value = c.name || "";
        document.getElementById("characterAge").value = c.age || "";
        document.getElementById("characterGender").value = c.gender || "Male";
        document.getElementById("characterFace").value = c.face || "";
        document.getElementById("characterHair").value = c.hair || "Short Hair";
        document.getElementById("characterCostume").value = c.costume || "Casual Dress";
        document.getElementById("characterDescription").value = c.description || "";

        characterImageData = c.image || "";
        showCharacterImage(characterImageData);

    } catch (error) {
        console.log("Character loading failed");
    }
}
// CHARACTER STUDIO - FIXED

let characterImageData = "";

const imageInput = document.getElementById("characterImage");
const previewBox = document.getElementById("characterPreview");
const saveButton = document.getElementById("saveCharacter");

function showCharacterImage(data) {
    previewBox.innerHTML = "";

    if (!data) {
        previewBox.textContent = "🎭 Character Image Preview";
        return;
    }

    const img = document.createElement("img");
    img.src = data;
    img.alt = "Character Preview";
    img.style.width = "100%";
    img.style.maxWidth = "300px";
    img.style.height = "auto";
    img.style.borderRadius = "12px";
    img.style.display = "block";

    previewBox.appendChild(img);
}

imageInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
        const img = new Image();

        img.onload = function () {
            const canvas = document.createElement("canvas");
            const maxSize = 700;

            let width = img.width;
            let height = img.height;

            if (width > height && width > maxSize) {
                height = height * maxSize / width;
                width = maxSize;
            } else if (height > maxSize) {
                width = width * maxSize / height;
                height = maxSize;
            }

            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);

            characterImageData =
                canvas.toDataURL("image/jpeg", 0.7);

            showCharacterImage(characterImageData);
        };

        img.onerror = function () {
            alert("Image loading failed.");
        };

        img.src = event.target.result;
    };

    reader.onerror = function () {
        alert("Unable to read image.");
    };

    reader.readAsDataURL(file);
});

// SAVE CHARACTER

saveButton.addEventListener("click", function () {
    const character = {
        name: document.getElementById("characterName").value,
        age: document.getElementById("characterAge").value,
        gender: document.getElementById("characterGender").value,
        face: document.getElementById("characterFace").value,
        hair: document.getElementById("characterHair").value,
        costume: document.getElementById("characterCostume").value,
        description: document.getElementById("characterDescription").value,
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
    const saved = localStorage.getItem("aiFilmCharacter");

    if (saved) {
        const c = JSON.parse(saved);

        document.getElementById("characterName").value = c.name || "";
        document.getElementById("characterAge").value = c.age || "";
        document.getElementById("characterGender").value = c.gender || "Male";
        document.getElementById("characterFace").value = c.face || "";
        document.getElementById("characterHair").value = c.hair || "Short Hair";
        document.getElementById("characterCostume").value = c.costume || "Casual Dress";
        document.getElementById("characterDescription").value = c.description || "";

        characterImageData = c.image || "";
        showCharacterImage(characterImageData);
    }
} catch (error) {
    console.log("Character loading failed", error);
}
