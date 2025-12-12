async function latestPost() {
    const apiUrl =
        "https://openapi.programming-hero.com/api/retro-forum/latest-posts";
    const res = await axios.get(apiUrl);
    const latestPosts = res.data;
    displayLatestPost(latestPosts);
}

function displayLatestPost(latestPosts) {
    const displayLatestPostElement = document.getElementById("latest-post");
    for (latestPost of latestPosts) {
        // console.log(latestPost);
        const div = document.createElement("div");
        div.classList = "min-w-1/3 border-2 rounded-xl p-10 bg-[#f3f3f4]";
        div.innerHTML = `
            <img
                src="${latestPost.cover_image}"
                alt=""
                class="w-full rounded-2xl"
            />
            <div>
                <p class="text-sm py-4">
                    <i class="fa-regular fa-calendar"></i> ${
                        latestPost.author?.posted_date || "No publish date"
                    }
                </p>
                <h3 class="text-xl font-medium">
                    ${latestPost.title}
                </h3>
                <p class="text-base font-normal py-4">
                    ${latestPost.description}
                </p>
                <div class="flex gap-4 items-center">
                    <img
                        src='${latestPost.profile_image}'
                        alt=""
                        class="w-10 rounded-full"
                    />
                    <div>
                        <h4>${latestPost.author.name}</h4>
                        <p>${latestPost.author?.designation || "Unknown"}</p>
                    </div>
                </div>
            </div>
        `;
        displayLatestPostElement.append(div);
    }
}

latestPost();
