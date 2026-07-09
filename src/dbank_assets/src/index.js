import { dbank } from "../../declarations/dbank";

const formatAmount = (value = 0) => Number(value).toFixed(2);

const updateBalance = async () => {
  const output = document.getElementById("value");
  if (!output) return;

  try {
    const currentAmount = await dbank.checkBalance();
    output.innerText = formatAmount(currentAmount);
  } catch (err) {
    console.error("Unable to load balance:", err);
    output.innerText = "Error";
  }
};

const getNumericInput = (id) => {
  const input = document.getElementById(id);
  if (!input) return 0;

  const value = parseFloat(input.value);
  return Number.isFinite(value) ? value : 0;
};

const showMessage = (message) => {
  window.alert(message);
};

window.addEventListener("load", async () => {
  const form = document.querySelector("form");
  const submitButton = document.getElementById("submit-btn");

  await updateBalance();

  if (!form) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const topUpAmount = getNumericInput("input-amount");
    const withdrawalAmount = getNumericInput("withdrawal-amount");

    // Check for negative values first
    if (topUpAmount < 0 || withdrawalAmount < 0) {
      showMessage("Amount cannot be negative.");
      return;
    }

    // Ensure at least one positive amount is entered
    if (topUpAmount <= 0 && withdrawalAmount <= 0) {
      showMessage("Please enter a positive amount to top up or withdraw.");
      return;
    }

    submitButton?.setAttribute("disabled", "true");

    try {
      if (topUpAmount > 0) {
        await dbank.topUp(topUpAmount);
      }

      if (withdrawalAmount > 0) {
        await dbank.withdrawal(withdrawalAmount);
      }

      await dbank.compound();
      await updateBalance();

      showMessage("Transaction completed successfully.");

      const input = document.getElementById("input-amount");
      const withdrawal = document.getElementById("withdrawal-amount");

      if (input) input.value = "";
      if (withdrawal) withdrawal.value = "";
    } catch (err) {
      console.error("Transaction failed:", err);
      showMessage("Transaction failed. Please check the console for details.");
    } finally {
      submitButton?.removeAttribute("disabled");
    }
  });
});