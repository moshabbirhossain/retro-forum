async function loadData(inputData = "") {
    showLoader();
    try {
        const apiUrl = `https://openapi.programming-hero.com/api/retro-forum/posts?category=${inputData}`;
        // console.log(res.data);
        const res = await axios.get(apiUrl);
        const posts = res.data.posts;
        // console.log(posts);
        displayData(posts);
    } catch (error) {
        console.log(error);
    } finally {
        hideLoader();
    }
}

function displayData(posts) {
    const allPost = document.getElementById("all-post");
    allPost.innerHTML = "";
    if (!posts || posts.length === 0) {
        allPost.innerHTML = `
            <p class="text-center text-red-500 font-semibold">
                No post found
            </p>
        `;
        return;
    }
    for (const post of posts) {
        const div = document.createElement("div");
        div.classList =
            "w-full lg:min-w-2/3 gap-4 flex lg:justify-between items-start border-2 rounded-xl px-4 py-10 lg:p-10 bg-[#f3f3f4]";
        div.innerHTML = `
        <img src="${post.image}" alt="" class="w-16 h-16 rounded-full"/>
        <div>
            <div class="flex gap-6 items-center text-xs font-medium">
                <p>#${post.category}</p>
                <p>Author: ${post.author.name}</p>
            </div>
            <h3 class="text-xl font-medium">
                ${post.title}
            </h3>
            <p class="text-base font-normal py-4">
                It’s one thing to subject yourself to ha
                Halloween costume mishap because, hey that’s
                your prerogative
            </p>
            <div class="border-b-2 border-dotted"></div>
            <div class="flex justify-between items-center pt-6">
                <div class="flex gap-4 lg:gap-6 w-2/3">
                    <p class="flex flex-row items-center"><i class="fa-regular fa-message"></i> <span class="pl-2">${post.comment_count}</span></p>
                    <p class="flex flex-row items-center"><i class="fa-regular fa-eye"></i></i> <span class="pl-2">${post.view_count}</span></p>
                    <p class="flex flex-row items-center"><i class="fa-regular fa-clock"></i> <span class="pl-2">${post.posted_time}</span></p>
                </div>
                <div>
                    <button class="mark-read-btn bg-teal-600 text-white p-1 rounded-full" data-title="${post.title}" data-view="${post.view_count}">
                        <i class="fa-solid fa-inbox"></i>
                    </button>
                </div>
            </div>
        </div>
        `;
        allPost.append(div);
    }
}

document.getElementById("search-post").addEventListener("click", () => {
    const inputDataElement = document.getElementById("search-field");
    const inputDataText = inputDataElement.value;
    // console.log(inputDataText);
    inputDataElement.value = "";
    loadData(inputDataText);
});

function showLoader() {
    const loaderElement = document.getElementById("loader");
    loaderElement.classList.remove("hidden");
}

function hideLoader() {
    const loaderElement = document.getElementById("loader");
    loaderElement.classList.add("hidden");
}

loadData();

document.getElementById("all-post").addEventListener("click", (e) => {
    const btn = e.target.closest(".mark-read-btn");
    if (!btn) return;
    const { title, view } = btn.dataset;
    handleReadData(title, view);
});

let readCount = 1;
function handleReadData(title, view) {
    const readCountData = document.getElementById("mark-as-read");
    readCountData.innerText = readCount++;
    // console.log("Clicked read button", view);
    const readData = document.getElementById("read-list");
    const div = document.createElement("div");
    div.classList =
        "flex justify-between items-center gap-4 bg-white p-6 rounded-xl";
    div.innerHTML = `
    <p class="text-sm font-normal">
        ${title}
    </p>
    <p class="flex flex-row items-center"><i class="fa-regular fa-eye"></i> <span class="pl-2">${view}</span></p>
    `;
    readData.append(div);
}
