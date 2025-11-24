let activityEl = document.getElementById("activity");
let typeEl = document.getElementById("type");
let participantsEl = document.getElementById("participants");
let loadingEl = document.getElementById("loading");
let errorEl = document.getElementById("error");

let btn = document.getElementById("btn");
let typeSelect = document.getElementById("typeSelect");

async function getActivity() {

    loadingEl.textContent = "Loading...";
    errorEl.textContent = "";
    activityEl.textContent = "";
    typeEl.textContent = "";
    participantsEl.textContent = "";

    try {
        let selectedType = typeSelect.value;
        let url = "https://www.boredapi.com/api/activity";

        if (selectedType !== "") {
            url += "?type=" + selectedType;
        }

        let response = await fetch(url);
        let data = await response.json();

        // FIX: Bored API uses "error" property when no activity is found
        if (data.error) {
            loadingEl.textContent = "";
            errorEl.textContent = "No activity found for this type. Try another type.";
            return;
        }

        loadingEl.textContent = "";

        activityEl.textContent = data.activity;
        typeEl.textContent = "Type: " + data.type;
        participantsEl.textContent = "Participants: " + data.participants;

    } catch (err) {
        loadingEl.textContent = "";
        errorEl.textContent = "Oops! Something went wrong. Try again.";
    }
}

btn.addEventListener("click", getActivity);

getActivity();
