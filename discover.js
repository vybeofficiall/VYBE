
const musicGrid = document.getElementById("musicGrid");
const musicSearch = document.getElementById("musicSearch");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");
const filterButtons = document.querySelectorAll(".filter-button");

let activeFilter = "all";

function renderMusic() {

    const searchValue = musicSearch.value
        .trim()
        .toLocaleLowerCase("tr");

    const filteredMusic = VYBE_MUSIC.filter(song => {

        const matchesFilter =
            activeFilter === "all" ||
            song.category === activeFilter;

        const searchableText =
            `${song.title} ${song.artist} ${song.genre}`
            .toLocaleLowerCase("tr");

        const matchesSearch =
            searchableText.includes(searchValue);

        return matchesFilter && matchesSearch;
    });

    musicGrid.innerHTML = "";

    resultCount.textContent =
        `${filteredMusic.length} TRACKS`;

    emptyMessage.hidden = filteredMusic.length !== 0;

    filteredMusic.forEach(song => {

        const card = document.createElement("article");

        card.className = "discover-card";

        const artwork = document.createElement("div");
        artwork.className = `discover-artwork artwork-${song.category}`;

        const initials = document.createElement("span");
        initials.textContent = song.initials;
        artwork.appendChild(initials);

        const details = document.createElement("div");
        details.className = "discover-details";

        const title = document.createElement("h3");
        title.textContent = song.title;

        const artist = document.createElement("p");
        artist.textContent = song.artist;

        const meta = document.createElement("div");
        meta.className = "discover-meta";

        const genre = document.createElement("span");
        genre.textContent = song.genre;

        const release = document.createElement("span");
        release.textContent = song.release;

        meta.append(genre, release);
        details.append(title, artist, meta);
        card.append(artwork, details);

        musicGrid.appendChild(card);
    });
}

musicSearch.addEventListener("input", renderMusic);

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        activeFilter = button.dataset.filter;

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderMusic();
    });

});

renderMusic();
