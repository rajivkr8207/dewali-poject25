const blessingAudio = document.getElementById("blessingAudio");
const startAudioButton = document.getElementById("startAudioButton");
const notification = document.getElementById("notification");
startAudioButton.addEventListener("click", () => {
  document.querySelector(".notification").classList.add("hidden");
  blessingAudio
    .play()
    .then(() => {
      startAudioButton.style.display = "none";
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              blessingAudio.play(); 
            } else {
              blessingAudio.pause();
            }
          });
        },
        { threshold: 0.5 }
      ); 
      observer.observe(document.getElementById("geting_Blessings"));
    })
    .catch((error) => {
      console.error("Audio playback failed:", error);
    });
});
document.getElementById("notAudio").addEventListener("click", function () {
  document.querySelector(".notification").classList.add("hidden");
});
const receivername = document.querySelector("#username");
const sendername = document.querySelector("#sender");
receivername.innerText =
  new URLSearchParams(location.search).get("reciever") ||
  document.querySelector(".heroname").classList.add("hidden");
sendername.innerText =
  new URLSearchParams(location.search).get("sender") || "Rajiv kumar";

  
const notify = document.getElementById("notice");
if (localStorage.getItem('notify')){
  notify.classList.add("hidden");
}
const brust = () => {
  const notify = document.getElementById("notice");
  notify.classList.add("hidden");
  localStorage.setItem("notify", "yes");
  window.scroll(0, 0);
  const brustcrackerElement = document.querySelector(".brustcracker");
  const audio = document.getElementById("cracker");

  brustcrackerElement.classList.remove("hidden");

  // Play audio programmatically
  audio.play().catch((error) => {
    console.log("Audio playback was prevented:", error);
  });

  setTimeout(() => {
    brustcrackerElement.classList.add("hidden");
    audio.pause(); // Stop audio after hiding
    audio.currentTime = 0; // Reset audio for next playback
  }, 3000);
};
