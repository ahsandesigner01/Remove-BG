import { removeBackground } from "@imgly/background-removal";
import "./style.css";

const fileInput = document.querySelector("#file-input");
const dropZone = document.querySelector("#drop-zone");
const editor = document.querySelector("#editor");
const progress = document.querySelector("#progress");
const progressTitle = document.querySelector("#progress-title");
const progressMessage = document.querySelector("#progress-message");
const errorBox = document.querySelector("#error");
const originalImage = document.querySelector("#original-image");
const resultImage = document.querySelector("#result-image");
const downloadButton = document.querySelector("#download-button");
const resetButton = document.querySelector("#reset-button");

let resultUrl = null;
let originalUrl = null;

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
}

function clearUrls() {
  if (resultUrl) URL.revokeObjectURL(resultUrl);
  if (originalUrl) URL.revokeObjectURL(originalUrl);
  resultUrl = null;
  originalUrl = null;
}

function reset() {
  clearUrls();
  fileInput.value = "";
  editor.classList.add("hidden");
  progress.classList.add("hidden");
  errorBox.classList.add("hidden");
  dropZone.classList.remove("hidden");
  downloadButton.disabled = true;
  resultImage.removeAttribute("src");
  originalImage.removeAttribute("src");
}

async function processImage(file) {
  if (!file) return;
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    showError("Please choose a JPG, PNG, or WEBP image.");
    return;
  }
  if (file.size > 15 * 1024 * 1024) {
    showError("This image is larger than 15 MB. Please choose a smaller file.");
    return;
  }

  errorBox.classList.add("hidden");
  dropZone.classList.add("hidden");
  editor.classList.add("hidden");
  progress.classList.remove("hidden");
  progressTitle.textContent = "Removing background...";
  progressMessage.textContent = "The AI model may take a little while to load the first time.";

  clearUrls();
  originalUrl = URL.createObjectURL(file);
  originalImage.src = originalUrl;

  try {
    const blob = await removeBackground(file, {
      output: { format: "image/png", quality: 1 }
    });
    resultUrl = URL.createObjectURL(blob);
    resultImage.src = resultUrl;
    progress.classList.add("hidden");
    editor.classList.remove("hidden");
    downloadButton.disabled = false;
  } catch (error) {
    console.error(error);
    progress.classList.add("hidden");
    dropZone.classList.remove("hidden");
    showError("Sorry, background removal failed. Check your internet connection and try a different image.");
  }
}

fileInput.addEventListener("change", (event) => processImage(event.target.files[0]));
resetButton.addEventListener("click", reset);

downloadButton.addEventListener("click", () => {
  if (!resultUrl) return;
  const link = document.createElement("a");
  link.href = resultUrl;
  link.download = "clearcut-background-removed.png";
  document.body.appendChild(link);
  link.click();
  link.remove();
});

["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.add("dragging");
  });
});
["dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, (event) => {
    event.preventDefault();
    dropZone.classList.remove("dragging");
  });
});
dropZone.addEventListener("drop", (event) => {
  const file = event.dataTransfer.files[0];
  processImage(file);
});