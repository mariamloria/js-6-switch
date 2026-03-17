let anteba = () =>{
    document.getElementById("bulb").src = "assets/img/lightbulbon.png";
};
document.getElementById("anteba").addEventListener(
    "click",
    anteba
);
let chaqroba = () =>{
    document.getElementById("bulb").src ="assets/img/lightbulboff.png";
};

document.getElementById("chaqroba").addEventListener(
    "click",
    chaqroba
);

let jami = (a,b) =>{
    return a+b;
}
console.log(jami(4,8));

let sayhi = () =>{
    console.log("hi");
    // return "hi"
}

let universal = ()=>{
    let src = document.getElementById("bulb").src;
    console.log(src);

    // http://127.0.0.1:5500/assets/img/lightbulboff.png

    // assets/img/lightbulboff.png

    if (src.includes("lightbulboff")){
        // document.getElementById("bulb").src = "assets/img/lightbulbon.png";
        anteba();
    }else{
        // document.getElementById("bulb").src = "assets/img/lightbulboff.png";
        chaqroba();
    }
}
document.getElementById("universal").addEventListener(
    "click",
    universal
)