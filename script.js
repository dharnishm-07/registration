let currentStep = 0;
const formSteps = document.querySelectorAll(".form-step");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const form = document.getElementById("fitnessForm");

function showStep(step) {
  formSteps.forEach((formStep, index) => {
    if (index === step) {
      formStep.classList.add("active");
    } else {
      formStep.classList.remove("active");
    }
  });

  if (step === 0) {
    prevBtn.style.display = "none";
    nextBtn.innerText = "Next";
  } else if (step === formSteps.length - 1) {
    prevBtn.style.display = "inline-block";
    nextBtn.innerText = "Submit";
  } else {
    prevBtn.style.display = "inline-block";
    nextBtn.innerText = "Next";
  }
}

nextBtn.addEventListener("click", () => {
  if (currentStep < formSteps.length - 1) {
    currentStep++;
    showStep(currentStep);
  } else {
    alert("🎉 Registration submitted successfully!");
    form.reset();
    currentStep = 0;
    showStep(currentStep);
  }
});

prevBtn.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep--;
    showStep(currentStep);
  }
});

showStep(currentStep);
