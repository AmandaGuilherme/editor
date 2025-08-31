let opbutton = document.querySelectorAll(".option-button");
let advopbotoes = document.querySelectorAll(".adv-option-button");
let font = document.getElementById("fontName");
let fontsize = document.getElementById("fontSize");

let link = document.getElementById("createLink");
let aling = document.querySelectorAll(".aling");
let space = document.querySelectorAll(".spacing");
let format = document.querySelectorAll(".format");
let script = document.querySelectorAll(".script");

let fontList = [
    "Arial",
    "Verdana",
    "Times New Roman",
    "Garamond",
    "Georgia",
    "Courier New",
    "cursive",
  ];

const iniciar = () =>{
    highlighter(aling,true);
    highlighter(space,true);
    highlighter(format,true);
    highlighter(script,true);

    fontList.map(value =>{

        let option = document.createElement("option");
        option.value = value;
        option.innerText = value;
        font.appendChild(option);

    })

    for(let i = 1; i<= 7;i++){
       let option = document.createElement("option");
        option.value = i;
        option.innerHTML = i;
        fontsize.appendChild(option);   
    }
    fontsize.value = 3;
};

const modifyText = (command, defaultUi, value) =>{
document.execCommand(command, defaultUi, value);
}


opbutton.forEach(button => {
    button.addEventListener("click", () =>{
    modifyText(button.id, false, null)
    });
});


advopbotoes.forEach(button => {
    button.addEventListener("change", () =>{
    modifyText(button.id, false, button.value);
    });
});

link.addEventListener("click", () => {
let userlink = prompt("enter a url");
if(/http/i.test(userlink)){
modifyText(link.id, false, userlink);
}else{
 userlink = "http://" + userlink;
 modifyText(link.id, false, userlink);   
}
});




const highlighter = (className, needsRemoval) =>{
className.forEach(button => {
 button.addEventListener("click",()=>{
    //needRemoval = true significa que apenas um botão deve ser destacado e o outro seria normal
    if(needsRemoval){
    let alreadyActive = false;
    //Verifica se o valor da classe especificado existe no atributo de classe do elemento.
    if(button.classList.contains("active")){
        alreadyActive = true;
    }
    highlighterRemover(className);
        if(!alreadyActive){
            button.classList.add("active");
        }else{
        button.classList.toggle("active");    
        }
    }
 }
 
 )   
});

}

const highlighterRemover = (className)=>{
  className.forEach(button =>{
  button.classList.remove("active");

  })  
}


window.onload = iniciar();