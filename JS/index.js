// user info:
const navbarList = document.querySelector('.navbar-list'); 
const iframesList = document.querySelector('.iframes-list');

// API endpoints
const userMediaIp = 'https://n105.softwareengineer.uz/api/v1/files/';
const AllUsersApi = "https://n105.softwareengineer.uz/api/v1/users/all";
const AllVideosApi = 'https://n105.softwareengineer.uz/api/v1/files/all';


// get users data 
async function renderUsers() {
    try {
        const response = await axios.get(AllUsersApi);
        const users = response.data.data;

        for (let user of users) {
                navbarList.innerHTML += 
            `<li onclick = getUserVideo(${user.id}) class="channel"        data-id="1">
                        <a href="#">
                            <img src= "${userMediaIp}${user.photo}"
                                alt="channel-icon"
                                width="30px" height="30px">
                            <span>${user.name}</span>
                        </a>
            </li> `;
        }
    } catch (error) {
        console.error("Axios so'rovida xato:", error);
    }
}

renderUsers()


// get user video by id
async function getUserVideo(userId) {
    const userVideoApi = await axios.get(`https://n105.softwareengineer.uz/api/v1/users/files/${userId}`);

    iframesList.innerHTML = ""; // Avvalgi videolarni tozalash

    const videos = userVideoApi.data.data.files;
    const user = userVideoApi.data.data;
    console.log(user)

    videos.forEach(video => {
        iframesList.innerHTML += `
                <li class="iframe">
                        <video src=${userMediaIp}${video.file} controls=""></video>
                        <div class="iframe-footer">
                            <img src="${userMediaIp}${user.photo}" alt="channel-icon">
                            <div class="iframe-footer-text">
                                <h2 class="channel-name">${user.name}</h2>
                                <h3 class="iframe-title">${video.title}</h3>
                                <time class="uploaded-time">${video.createdAt}</time>
                                <a class="download" href="#">
                                    <span>${video.size}</span><span>MB</span>
                                    <img src="./img/download.png">
                                </a>
                            </div>
                        </div>
                </li>
        `;
    });

}


// get all videos
async function getAllVideos() {
    try {
        const allVideosApi = await axios.get(AllVideosApi);
        const videoData = allVideosApi.data.data;

        let html = "";

        for (let items of videoData) {
            html += `
            <li class="iframe">
                <video src='${userMediaIp}${items.video}' controls></video>
                <div class="iframe-footer">
                    <img src="${userMediaIp}${items.user?.photo}" alt="channel-icon">
                    <div class="iframe-footer-text">
                        <h2 class="channel-name">${items.user?.name}</h2>
                        <h3 class="iframe-title">${items.title}</h3>
                        <time class="uploaded-time">
                            ${new Date(items.createdAt).toLocaleString()}
                        </time>
                        <a class="download" href="#">
                            <span>${items.size}</span><span>MB</span>
                            <img src="./img/download.png">
                        </a>
                    </div>
                </div>
            </li>`;
        }

        iframesList.innerHTML = html;

    } catch (error) {
        console.error(error);
    }
}

getAllVideos()