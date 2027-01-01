const form = document.querySelector("#cv-form");
const placeholder = document.querySelector("#preview-placeholder");
const sheet = document.querySelector("#cv-sheet");
const printButton = document.querySelector("#print-cv");

function value(name) {
  return new FormData(form).get(name)?.toString().trim() ?? "";
}

function makeProfile(role, experience, skills) {
  const experienceText = experience ? " I bring practical experience and a strong work ethic." : " I am motivated to build practical experience and contribute to a team.";
  const skillsText = skills.length ? ` My key strengths include ${skills.slice(0, 4).join(", ")}.` : "";
  return `Applying for ${role},${experienceText}${skillsText}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const name = value("name");
  const email = value("email");
  const phone = value("phone");
  const role = value("role");
  const experience = value("experience");
  const education = value("education");
  const skills = value("skills").split(",").map((skill) => skill.trim()).filter(Boolean);

  document.querySelector("#out-name").textContent = name;
  document.querySelector("#out-contact").textContent = [email, phone].filter(Boolean).join(" · ");
  document.querySelector("#out-role").textContent = role;
  document.querySelector("#out-profile").textContent = makeProfile(role, experience, skills);
  document.querySelector("#out-experience").textContent = experience || "Add your relevant work experience here.";
  document.querySelector("#out-education").textContent = education || "Add your education or training here.";
  document.querySelector("#out-skills").textContent = skills.join(" · ") || "Add your key skills here.";

  placeholder.classList.add("hidden");
  sheet.classList.remove("hidden");
  printButton.disabled = false;
});

printButton.addEventListener("click", () => window.print());
