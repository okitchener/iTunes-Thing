$(document).ready(function () {
    const url = "https://itunes.apple.com/search";

    $("#searchForm").on("submit", function (e) {
        e.preventDefault();

        const term = $("#searchTerm").val().trim();
        const media = $("#mediaType").val();

        $("#results").empty();


        const params = {
            term: term,
            limit: 20
        };

        if (media !== "all") {
            params.media = media;
        }

        $.get(url, params, function (data) {
            console.log("response", data);

            const results = data.results || [];

            results.forEach(function (item) {
                const title = item.trackName || item.collectionName || "No Title";
                const artist = item.artistName || "Unknown Artist";
                const image = item.artworkUrl100
                    ? item.artworkUrl100.replace("100x100bb", "300x300bb")
                    : "";

                const card = `
                    <div class="result-card">
                        ${image ? `<img src="${image}" alt="${title}">` : ""}
                        <h3>${title}</h3>
                        <p>${artist}</p>
                    </div>
                `;

                $("#results").append(card);
            });
        }, "json");

        console.log("loaded");
    });
});
