const username = document.getElementById('username')
const password = document.getElementById('password')
const btn = document.getElementById('btn')

const openbtn = document.getElementById('openbtn')
const closebtn = document.getElementById('closebtn')

const users = [
    {
        name: "shokir",
        password: "shokir",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRNwbDXByAo5ISbINNezkdHCyrD0QVjHpfJCcyRtrF8w&s=10"
    },
    {
        name: "Johongirxoja",
        password: "johongirxoja",
        img: "https://images.uzum.uz/ckshma7n7c6qm23gff90/t_product_540_high.jpg"
    },
    {
        name: "ali",
        password: "ali123",
        img: "https://i.pravatar.cc/300?img=3"
    },
    {
        name: "vali",
        password: "vali123",
        img: "https://i.pravatar.cc/300?img=4"
    },
    {
        name: "sardor",
        password: "sardor123",
        img: "https://i.pravatar.cc/300?img=5"
    },
    {
        name: "aziz",
        password: "aziz123",
        img: "https://i.pravatar.cc/300?img=6"
    },
    {
        name: "bekzod",
        password: "bekzod123",
        img: "https://i.pravatar.cc/300?img=7"
    },
    {
        name: "javohir",
        password: "javohir123",
        img: "https://i.pravatar.cc/300?img=8"
    },
    {
        name: "diyor",
        password: "diyor123",
        img: "https://i.pravatar.cc/300?img=9"
    },
    {
        name: "umar",
        password: "umar123",
        img: "https://i.pravatar.cc/300?img=10"
    }
];



openbtn.addEventListener('click' , () => {
    if(password.type == 'password'){
        password.type = "text"
        openbtn.classList.add("hidden")    
        closebtn.classList.remove("hidden")
    }
})

closebtn.addEventListener('click' , () => {
    if(password.type == 'text'){

        password.type = "password"
        closebtn.classList.add("hidden")
        openbtn.classList.remove("hidden")    
    }
})

btn.addEventListener('click', () => {
    const filterUser = users.filter(item => item.name == username.value && item.password == password.value)
    if(filterUser.length > 0){
        window.location.href = 'home.html'
        const newuser = []
        newuser.push(filterUser[0])
        localStorage.setItem("user" , JSON.stringify(newuser))
    }else{
        alert("Siz login yoki parolni hato yozdingiz")
    }
})


