let changemode = () =>{
    let icon = document.getElementById("toggleicon").innerHTML;
    console.log(icon);
    // <i class="fa-solid fa-toggle-off"></i>

    if (icon.includes("fa-toggle-off")){
        document.getElementById("toggleicon").innerHTML = '<i class="fa-solid fa-toggle-on"></i>';
        // shevucvalot cssis cvladebs mniSvneloba
        document.documentElement.style.setProperty('--bgcolor','gray');
        document.documentElement.style.setProperty('--btnmaincolor','red')

    }else{
        document.getElementById("toggleicon").innerHTML = '<i class="fa-solid fa-toggle-off"></i>';
        document.documentElement.style.setProperty('--bgcolor','white');
        document.documentElement.style.setProperty('--btnmaincolor','gray')


    }
}
document.getElementById("toggleicon").addEventListener(
        "click",
        changemode
    )