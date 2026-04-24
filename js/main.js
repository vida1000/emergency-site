// **************************** hotspot over salami ************************** //
document.querySelector("#hotspotsalami").addEventListener("mouseover", mouseoverSalami);
function mouseoverSalami() {
  console.log("mouseoverSalami");
  document.querySelector("#hotspotsalami circle").style.fill = "rgba(255,90,95,0.1)";
}

document.querySelector("#hotspotsalami").addEventListener("mouseout", mouseoutSalami);
function mouseoutSalami() {
  console.log("mouseoutSalami");
  document.querySelector("#hotspotsalami circle").style.fill = "#FF5A5F";
}

document.querySelector("#hotspotsalami").addEventListener("click", clickSalami);
function clickSalami() {
  console.log("clickSalami");
  document.querySelector(".info-text h2").textContent = "Salamien";
  document.querySelector(".info-text .placeholder").textContent = "#BMS - Bolle med salami. Det kan hurtigt blive det nye.";
  document.querySelector("#efficiency").textContent = "Brug salami som erstatning til osten i en bmo. Den tilføjer salt og krydret smag";
  document.querySelector("#requirement").textContent = "OBS! At nævne salami kan hurtigt skabe konflikter og debatter i København. Det er især en fare hvis man er omkring oste-elskere eller vegetarer.";
}

// ********************************* hotspot over kaffen ********************************* //

document.querySelector("#hotspotkaffe").addEventListener("mouseover", mouseoverKaffe);
function mouseoverKaffe() {
  console.log("mouseoverKaffe");
  document.querySelector("#hotspotkaffe circle").style.fill = "rgba(255,90,95,0.1)";
}

document.querySelector("#hotspotkaffe").addEventListener("mouseout", mouseoutKaffe);
function mouseoutKaffe() {
  console.log("mouseoutKaffe");
  document.querySelector("#hotspotkaffe circle").style.fill = "#FF5A5F";
}

document.querySelector("#hotspotkaffe").addEventListener("click", clickKaffe);
function clickKaffe() {
  console.log("clickKaffe");
  document.querySelector(".info-text h2").textContent = "Kaffen";
  document.querySelector(".info-text .placeholder").textContent = "#Distraktionsstrategien";
  document.querySelector("#efficiency").textContent = "Hvis bollen føles tom uden gammelknas:\n\n" + "- Tag en stærk slurk kaffe mellem bidder\n" + "- Vælg en mørkristet kaffe for dybde\n" + "- Fokusér på kaffeoplevelsen frem for manglen";
  document.querySelector("#requirement").textContent = "OBS! Der er chance for afhængighed af kaffe ved bare én tår!";
}

// ************************ hotspot over osten ******************************* //

document.querySelector("#hotspotost").addEventListener("mouseover", mouseoverOst);
function mouseoverOst() {
  console.log("mouseoverOst");
  document.querySelector("#hotspotost circle").style.fill = "rgba(255,90,95,0.1)";
}

document.querySelector("#hotspotost").addEventListener("mouseout", mouseoutOst);
function mouseoutOst() {
  console.log("mouseoutOst");
  document.querySelector("#hotspotost circle").style.fill = "#FF5A5F";
}

document.querySelector("#hotspotost").addEventListener("click", clickOst);
function clickOst() {
  console.log("clickOst");
  document.querySelector(".info-text h2").textContent = "Osten";
  document.querySelector(".info-text .placeholder").textContent = "#Alternativ-osten";
  document.querySelector("#efficiency").textContent = "Ingen gammelknas? Ingen panik: \n Prøv andre oste. \n Der findes mange gode oste derude, måske er det nu du skal gribe chancen og prøve noget nyt?";
  document.querySelector("#requirement").textContent = "OBS! Fare for din bolle er uspiselig";
}

/***************** forms***********************/
// virker ikke
// const form = document.querySelector("#form-info");

// const outputFirst = document.querySelector("#first_output");
// const outputAge = document.querySelector("#alder_output");
// const outputEmail = document.querySelector("#email_output");
// const outputSolution = document.querySelector("#løsning_output");
// const outputOst = document.querySelector("#ost_output");
// const outputTerms = document.querySelector("#terms_output");

// function handleSubmit(event) {
//   event.preventDefault();

//   // 1. saml formularens værdier i FormData
//   const formData = new FormData(form);

//   // 2. vis værdierne i de rigtige output-felter
//   outputFirst.textContent = formData.get("navn");
//   outputAge.textContent = formData.get("alder");
//   outputEmail.textContent = formData.get("email");
//   outputSolution.textContent = formData.getAll("løsning");
//   outputOst.textContent = formData.get("valg");
//   outputTerms.textContent = formData.get("accept_terms");

//   form.reset();
// }

// form.addEventListener("submit", handleSubmit);
