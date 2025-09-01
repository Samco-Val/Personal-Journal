const journalEntries = [
    {
        title: "LOG 1",
        date: "2025-06-19",
        details: "Birthday wishes from Garena; 'Dear ᴬᵁᴿᴬ°ꜱᴀᴍᴄᴏ, It's been 3 years since you joined Free Fire. Wish you a wonderful birthday'.",
    },
    {
        title: "LOG 2",
        date: "2025-06-19",
        details: "Won against 999~Fåmily.",
    },
    {
        title: "LOG 3",
        date: "2025-07-28",
        details: "Finally got our guild to level 6; After a very long guild war season, we were finally able to push our guild to level 6..(not my plan though). Nonetheless, I'm grateful.",
    },
];

//dynamically add new entries
function addEntry() {
  const titleInput = document.getElementById("title").value;
  const dateInput = document.getElementById("date").value;
  const description = document.getElementById("description").value;
  journalEntries.push(
    {
      title: titleInput,
      date: dateInput,
      details: description,
    }
  )
  console.log(journalEntries)
};
const someFunction = () => {

};

//display journalEntries
const entriesContainer = document.getElementById("entriesContainer");
const listContainer = document.createElement("ul");
journalEntries.forEach((item) => {
  const listItem = document.createElement("p");
  const title = document.createElement("p");
  title.textContent = item.title;
  const date = document.createElement("p");
  date.textContent = item.date;
  const  details = document.createElement("p");
  details.textContent = item.details;
  listItem.innerHTML = `
                          <div class="entry">
                            <div class="entry-header">
                              <h3>${title.textContent}</h3>
                              <p class="entry-date">${date.textContent}</p>
                            </div>
                            <div class="entry-section">
                              <p id="entry-details"><strong>${details.textContent}</strong></p>
                            </div>
                          </div>
                        `;
  listContainer.appendChild(listItem);
  entriesContainer.appendChild(listContainer);
});