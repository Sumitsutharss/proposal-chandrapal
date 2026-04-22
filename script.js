const approveButton = document.querySelector("#approveButton");
const clientSignature = document.querySelector("#clientSignature");
const clientSignDate = document.querySelector("#clientSignDate");
const approvalKey = "proposal_chandrapal_approved";
const approvalDateKey = "proposal_chandrapal_approved_date";

function applyApprovedState(approvedDate) {
  if (!approveButton || !clientSignature || !clientSignDate) {
    return;
  }

  clientSignature.classList.remove("is-hidden");
  clientSignDate.textContent = `Date: ${approvedDate}`;
  approveButton.classList.add("is-hidden");
}

if (approveButton && clientSignature && clientSignDate) {
  const isApproved = localStorage.getItem(approvalKey) === "true";
  const savedDate = localStorage.getItem(approvalDateKey);

  if (isApproved && savedDate) {
    applyApprovedState(savedDate);
  } else {
    approveButton.classList.remove("is-hidden");
    approveButton.disabled = false;
    approveButton.textContent = "Mark As Approved";
  }

  approveButton.addEventListener("click", () => {
    if (localStorage.getItem(approvalKey) === "true") {
      return;
    }

    const today = new Date();
    const approvedDate = `${String(today.getDate()).padStart(2, "0")}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${today.getFullYear()}`;

    localStorage.setItem(approvalKey, "true");
    localStorage.setItem(approvalDateKey, approvedDate);
    applyApprovedState(approvedDate);
  });
}
