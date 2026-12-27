(() => {
  "use strict";
  const search = document.getElementById("chipset-search");
  const groups = document.getElementById("cpu-groups");
  if (!search || !groups) return;
  const status = document.getElementById("cpu-results");
  const filter = document.createElement("div");
  filter.className = "cpu-filter";
  filter.setAttribute("role", "group");
  filter.setAttribute("aria-label", "Filter chipset examples by manufacturer");
  const options = ["All", "Qualcomm", "MediaTek", "Samsung", "Google", "Unisoc"];
  let maker = "All";
  options.forEach(option => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.setAttribute("aria-pressed", String(option === maker));
    button.addEventListener("click", () => {
      maker = option;
      filter.querySelectorAll("button").forEach(item =>
        item.setAttribute("aria-pressed", String(item === button))
      );
      apply();
    });
    filter.append(button);
  });
  search.after(filter);
  function apply() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    groups.querySelectorAll(".cpu-band").forEach(card => {
      const heading = card.querySelector("h3")?.textContent || "";
      const matchesMaker = maker === "All" || heading.toLowerCase().includes(maker.toLowerCase());
      const matchesQuery = !query || card.textContent.toLowerCase().includes(query);
      card.hidden = !(matchesMaker && matchesQuery);
      if (!card.hidden) visible += 1;
    });
    if (status) status.textContent = (query || maker !== "All")
      ? visible + " chipset group(s) match the selected filters."
      : "";
    const accordion = document.querySelector(".cpu-accordion");
    if ((query || maker !== "All") && accordion) accordion.open = true;
  }
  search.addEventListener("input", apply);
  apply();
})();