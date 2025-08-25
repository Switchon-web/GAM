// Tracks current point in the story
let chapter = "start";

const storyEl = document.getElementById("story");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");

btn1.addEventListener("click", () => choose(1));
btn2.addEventListener("click", () => choose(2));

function choose(choice) {
  switch (chapter) {
    case "start":
      if (choice === 1) {
        storyEl.textContent = "You turn left and find a dark forest. Do you enter or go back?";
        btn1.textContent = "Enter the forest";
        btn2.textContent = "Go back";
        chapter = "forest";
      } else {
        storyEl.textContent = "You turn right and see a river. Do you swim across or follow the riverbank?";
        btn1.textContent = "Swim across";
        btn2.textContent = "Follow riverbank";
        chapter = "river";
      }
      break;

    case "forest":
      if (choice === 1) {
        storyEl.textContent = "You brave the forest and find treasure! The End.";
        btn1.style.display = "none";
        btn2.style.display = "none";
      } else {
        storyEl.textContent = "You return to the crossroads.";
        btn1.textContent = "Go Left";
        btn2.textContent = "Go Right";
        chapter = "start";
      }
      break;

    case "river":
      if (choice === 1) {
        storyEl.textContent = "The current is too strong! You barely make it back. The End.";
        btn1.style.display = "none";
        btn2.style.display = "none";
      } else {
        storyEl.textContent = "Following the river leads to a peaceful village. The End.";
        btn1.style.display = "none";
        btn2.style.display = "none";
      }
      break;
  }
}