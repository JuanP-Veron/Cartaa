onload = () => {
  document.body.classList.remove("container");
};

document.querySelectorAll(".bubble").forEach((bubble, index) => {
  bubble.style.animationDelay = `${index * 1.5}s`;
});