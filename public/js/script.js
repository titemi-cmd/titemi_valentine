const bannerGif = document.getElementById("banner");

// NO button click
noButtons.forEach(button => {
  button.addEventListener("click", () => {
    chaiSound.play();

    // Change question heading
    questionHeading.textContent = noMessages[noClickCount % noMessages.length];

    // Shake container
    container.classList.add("shake");
    setTimeout(() => container.classList.remove("shake"), 400);

    // Move NO button randomly
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    button.style.transform = `translate(${x}px, ${y}px) scale(${Math.max(0.6, 1 - noClickCount*0.1)})`;

    // Grow YES button
    yesButton.style.transform = `scale(${1 + 0.2*noClickCount})`;

    // Change GIF to heartbreak
    bannerGif.src = "./public/images/heartbreak.gif";

    noClickCount++;
  });
});

// YES button click
yesButton.addEventListener("click", () => {
  kissSound.play();
  launchConfetti();

  // Change GIF back to teddy
  bannerGif.src = "./public/images/teddy.gif";

  questionHeading.style.display = "none";
  document.querySelector(".buttons").style.display = "none";
  messageContainer.style.display = "block";
});
