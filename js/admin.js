let token = localStorage.getItem("accessToken");

async function getUserFile()  {
    const addVideo = document.getElementById("videosList");

    const data = await axios.get(`https://n105.softwareengineer.uz/api/v1/files/my` , {
        headers: { 
            "Authorization":  `Beafer ${token}` 
        }
    });

    for( let i of data.data.data ) {
        addVideo.innerHTML += 
        `
        <li style = "position:relative" >
            <video height = "200" controls="true" src='https://n105.softwareengineer.uz/api/v1/files/${i.file}'></video>
            <p class="content" contenteditable="true"></p>
            <button style = "position:absolute; top:0; right:0" onclick = deleteItself(${i.id})><img style = " " src="./img/delete.png" width="25"></button>
        </li>
        `
    }

}

getUserFile();


videoForm.onsubmit = async function() {
    const formData = new FormData();
    formData.append("title" , videoInput.value );
    formData.append("file" , uploadInput.files[0] );
    
    const resp = await axios.post('https://n105.softwareengineer.uz/api/v1/files' , formData , {
        headers: {
            "Content-Type" :"multipart/form-data",
            "Authorization":  `Beafer ${token}` 
        }
    });


    location.reload();

}


const logOut = document.getElementById("logoutBtn");

logOut.onclick = function(e) {
    e.preventDefault();
    localStorage.removeItem("accessToken")
}

if ( !token ) {
    location = "./register.html"
}


async function deleteItself(id) {
    console.log(id)
    const res = await fetch(`https://n105.softwareengineer.uz/api/v1/files/${id}` , {
        method:"DELETE",

        headers: {
            "Authorization":  `Beafer ${token}` 
        }
    });

    location.reload();
    const w = await res.json();
    console.log(w)
}