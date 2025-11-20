document.querySelector("#hotspot_x5F_måne").addEventListener("click", updateInfoboxMåne);

function updateInfoboxMåne() {
  console.log("updateInfoboxMåne");
  document.querySelector(".info-text .title").textContent = "Hvad er der sket og hvordan?!";
  document.querySelector(".info-text .placeholder").textContent =
    "Greg er blevet ond, men hvordan? Greg fandt en forbandet gødningssæk i laden. En nat slog lynet ned på hans gård og noget vågnede i ham. Han blev ond. Han blev træt af at alle spillerne kom for, at købe billige varer- nu vil han have hævn. Greg vil overtage hele HayDay vernednen! Vi må finde en måde, at stoppe Greg på og redde HayDay verdenen!";
  document.querySelector("#efficiency").textContent =
    "beskyt dig selv og din gård: besøg ham kun om dagen- aldrig om natten, køb kun de varer du har brug for, undgå hans sorte hvede og hold øje med dine dyr- de kan opføre sig underligt. Beskyt dig selv og din gård: Gem et stykke bacon og et æble i din vejbutik- det er et fredsoffer. undgå at købe fra Gregs butik 3 gange i træk- den 3 gang åbner porten til hans forbandede lade";
  document.querySelector("#requirement").textContent = "Hold dine høns, køer og grise glade- Greg trives kun, hvor dyr er utilfredse. Fodr dem regelmæssigt. En sulten gris er et nemt mål for mørke kræfter.";
}
document.querySelector("#hotspot_x5F_mand").addEventListener("click", updateInfoboxMand);
function updateInfoboxMand() {
  console.log("#updateInfoboxMand");
  document.querySelector(".info-text .title").textContent = "Greg er blevet ond!";
  document.querySelector(".info-text .placeholder").textContent =
    "Hvad er gregs plan?! Greg den engang perfekte nabo er forbandet og derfor blevet ond. Når Greg kender dig, begynder han at ændre dine markeder. Han sørger for, at naboerne ikke sælger det, du leder efter. Dine dyr bliver mere sultne. Dine maskiner tager længere tid. Du tror, det bare er spillets tilfældighed… men det er Greg, der tester din tålmodighed Greg begynder at tilbyde dig perfekte tilbud — lige når du er træt, eller mangler én sidste vare. Men hver handel styrker hans kontrol. For hver kage du køber, stiger hans magt i Den Evige Lade";
  document.querySelector("#efficiency").textContent =
    " Gregs kræfter: visne afgrøder med et blik, alle der køber varer fra ham, vågner op til en tom silo, dyr opfører sig underligt og ligger sorte æg, sort mælk osv. Gregs plan er at overtage hele HayDay verdenen og gøre alle marker sterile, så kun hans sorte hvede vokser. Han vil bygge den evige lade, hvor ingen kan høste kun tjene ham ";
  document.querySelector("#requirement").textContent =
    "Tegn på Greg har været der: Dine maskiner stopper midt i produktionen, du finder ting på din gård du ikke selv har produceret, dine dyr virker urolige og utilfredse- de har brug for ekstra opmærksomhed.";
}
document.querySelector("#hotspot_x5F_hone").addEventListener("click", updateInfoboxHone);
function updateInfoboxHone() {
  console.log("#updateInfoboxHone");
  document.querySelector(".info-text .title").textContent = "Hvad skal vi gøre?!";
  document.querySelector(".info-text .placeholder").textContent =
    "Vores plan: Vi danner en alliance, med vores naboer og sammen finder vi en måde at stoppe Greg på. Vi skal finde Gregs svaghed og udnytte den til at redde HayDay verdenen fra den onde Greg.";
  document.querySelector("#efficiency").textContent =
    " Det vi skal bruge: Vi skal finde Gregs svaghed- måske hans fortid som en god nabo kan hjælpe os. Vi skal også finde redskaber til at bekæmpe hans mørke magi- måske noget fra din gård kan hjælpe? Vi skal bruge nogle redskaber. vi har gulerødder som er lystkastere, korn som er fælder, diamanter som kraftkilde, for at neutralisere Gregs skyggemagi";
  document.querySelector("#requirement").textContent =
    "Når han er besejret: Pludeselig bliver lystkastere, klarere, fuglene synger igen, og hønsene begynder at danse. Alle dine maskiner producerer dobbelt hastighed i 24 timer- det er naturens tak for din tapperhed. Du får et brev fra Greg, Den sande Greg, hvor han takker dig for at befrie ham. Gregs gård forvandels og bliver grøn og blomstrende igen. Frede genoprettes";
}
