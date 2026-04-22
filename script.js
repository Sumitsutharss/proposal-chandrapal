const approveButton = document.querySelector("#approveButton");
const clientSignature = document.querySelector("#clientSignature");
const clientSignDate = document.querySelector("#clientSignDate");

if (approveButton && clientSignature && clientSignDate) {
  approveButton.disabled = false;
  approveButton.textContent = "Mark As Approved";

  approveButton.addEventListener("click", () => {
    const today = new Date();
    const approvedDate = `${String(today.getDate()).padStart(2, "0")}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${today.getFullYear()}`;

    clientSignature.classList.remove("is-hidden");
    clientSignDate.textContent = `Date: ${approvedDate}`;
    approveButton.textContent = "Proposal Approved";
  });
}
