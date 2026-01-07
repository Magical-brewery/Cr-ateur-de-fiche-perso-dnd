// Cache tous les sections sauf la première

class CharacterSheet {
    owner = null;
    race = null;
    subrace = null;
    classe = null
    force = 0;
    dexterite = 0;
    constitution = 0;
    intelligence = 0;
    sagesse = 0;
    charisme = 0;
    b_force = 0;
    b_dexterite = 0;
    b_constitution = 0;
    b_intelligence = 0;
    b_sagesse = 0;
    b_charisme = 0

    constructor() {
    }
}

document.addEventListener('DOMContentLoaded', () => {
    let part_race = Array.from(document.getElementsByName("race"))
    let part_classe = Array.from(document.getElementsByName("classe"))
    let part_carac = Array.from(document.getElementsByName("car"))

    let sheet = new CharacterSheet();

    for (let i = 0; i < part_race.length; i++) {
        part_race[i].style.display = "none";
    }
    for (let i = 0; i < part_classe.length; i++) {
        part_classe[i].style.display = "none";
    }
    for (let i = 0; i < part_carac.length; i++) {
        part_carac[i].style.display = "none";
    }
    owner_element = document.getElementsByName("uname")[0];
    pinf_next = document.getElementsByName("pinf-next")[0]
    pinf_next.addEventListener('click', () => {
        if (owner_element.value.trim() === "") {
            alert("Veuillez entrer le nom du joueur.");
            return;
        }else {
            if (sheet.owner === null) {
                sheet.owner = owner_element.value.trim();
                for (let i = 0; i < part_race.length; i++) {
                    part_race[i].style.display = "block";
                }
                pinf_next.value = "Mettre à jour";
            }else{
                sheet.owner = owner_element.value.trim();
            }
        }

    });
});