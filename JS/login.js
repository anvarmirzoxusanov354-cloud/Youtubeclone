async function loginSubmit(e) {
    e.preventDefault()

    let user = {
        name:usernameInput.value,
        password:passwordInput.value
    }

    const res = await axios.post("https://n105.softwareengineer.uz/api/v1/auth/login",user)

    if(res.status == 201){
        window.localStorage.setItem("accessToken",res.data.accessToken)
        window.location = "index.html"
    }
     
}

loginForm.onsubmit = loginSubmit