function setLanguage(lang) {
  if (lang === "ar") {
    document.getElementById("title").innerText = "مرحبا في فندق الكلاب 🐶";
    document.getElementById("description").innerText = "أفضل مكان لرعاية الكلاب";
  } else if (lang === "en") {
    document.getElementById("title").innerText = "Welcome to Dog Hotel 🐶";
    document.getElementById("description").innerText = "The best place to care for dogs";
  }
}