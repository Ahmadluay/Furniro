//start code nav show icon and container link or hide icon and container link 
const 
    navList = document.querySelector(".fa-bars"),
    containerNavBara = document.querySelector(".containerLinksEventShow"),
    bars = document.querySelector(".fa-bars"),
    xmark = document.querySelector(".fa-xmark");

    
navList.onclick = _=> {
    containerNavBara.classList.remove("d-none")
    bars.classList.remove("fa-bars")
    xmark.classList.remove("d-none")
}

xmark.onclick = _=> {
    containerNavBara.classList.add("d-none")
    bars.classList.add("fa-bars")
    xmark.classList.add("d-none")
}

// end code show and hide link