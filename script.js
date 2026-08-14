/**
 * Loads and displays starred repositories
 */
function loadStarredRepositories() {
  const list = document.querySelector("#starred");
  
  // Error handling: check if element exists
  if (!list) {
    console.error("Error: #starred element not found in DOM");
    return;
  }
  
  fetch("events.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then((events) => {
      // Validate data structure
      if (!Array.isArray(events)) {
        throw new Error("Events data must be an array");
      }
      
      if (events.length === 0) {
        list.innerHTML = "<li>No starred repositories yet.</li>";
        list.setAttribute("aria-busy", "false");
        return;
      }
      
      // Clear loading state and render items
      list.innerHTML = "";
      events.forEach((event) => {
        // Validate required fields
        if (!event.name || !event.starred) {
          console.warn("Skipping invalid event:", event);
          return;
        }
        
        const item = document.createElement("li");
        item.textContent = `${event.name} — starred ${event.starred}`;
        list.appendChild(item);
      });
      list.setAttribute("aria-busy", "false");
    })
    .catch((error) => {
      console.error("Error loading repositories:", error);
      list.innerHTML = `<li style="color: red;">Error loading repositories: ${error.message}</li>`;
      list.setAttribute("aria-busy", "false");
    });
}

// Load repositories when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadStarredRepositories);
} else {
  loadStarredRepositories();
}
