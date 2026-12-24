/* ==========================================================
   AWS Static Website Hosting - JavaScript
   Author: Tanmay Ganesh Belsare (CIS1281)
   Runs in the visitor's browser; S3 only delivers this file.
   ========================================================== */

// Put the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Get the button and the result area
var checkBtn = document.getElementById("check-btn");
var result   = document.getElementById("result");

// Add one row (label + value) to the result list
function addRow(label, value) {
  var dt = document.createElement("dt");
  var dd = document.createElement("dd");
  dt.textContent = label;
  dd.textContent = value;
  result.appendChild(dt);
  result.appendChild(dd);
}

// When the button is clicked, read details of this page load
checkBtn.addEventListener("click", function () {
  result.innerHTML = "";          // clear old results

  // Page load time from the browser's Performance API (in milliseconds)
  var nav = performance.getEntriesByType("navigation")[0];
  var loadTime = nav ? Math.round(nav.duration) + " ms" : "not available";

  addRow("Address", window.location.href);
  addRow("Protocol", window.location.protocol.replace(":", "").toUpperCase());
  addRow("Served from", window.location.hostname || "local file");
  addRow("Page load time", loadTime);
  addRow("Your screen", window.innerWidth + " x " + window.innerHeight + " px");

  // Explain the protocol in plain words
  if (window.location.protocol === "http:") {
    addRow("Note", "HTTP only. S3 website endpoints do not support HTTPS.");
  }

  result.hidden = false;
  checkBtn.textContent = "Run check again";
});
