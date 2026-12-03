const calculateButton = document.getElementById("calculate-button");

calculateButton.addEventListener("click", calculateCost);

function calculateCost() {
  const distance = Number(document.getElementById("distance").value);
  const consumption = Number(document.getElementById("consumption").value);
  const price = Number(document.getElementById("price").value);
  const result = document.getElementById("result");

  if (
    distance <= 0 ||
    consumption <= 0 ||
    price <= 0 ||
    document.getElementById("distance").value === "" ||
    document.getElementById("consumption").value === "" ||
    document.getElementById("price").value === ""
  ) {
    result.textContent = "Παρακαλώ συμπλήρωσε σωστά όλα τα πεδία με θετικές τιμές.";
    return;
  }

  const litersNeeded = (distance / 100) * consumption;
  const totalCost = litersNeeded * price;

  result.textContent =
    "Θα χρειαστείς περίπου " + litersNeeded.toFixed(2) +
    " λίτρα καυσίμου. Το συνολικό κόστος είναι " +
    totalCost.toFixed(2) + " €.";
}