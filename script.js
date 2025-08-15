//calculator program

const display =document.querySelector(".input-calcualtor");

function appendtodisplay(input){
    display.value +=input;
}
function calculate(){
    try{display.value=eval(display.value);

    }
    catch(error){
        display.value="Error"
    }
    
}
function cleardisplay(){
    display.value ="";

}