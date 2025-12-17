function grade_calculator(event){
    event.preventDefault()
const username= document.getElementById("username").value     
const obtain =(document.getElementById("obtain").value)
const total  = (document.getElementById("total").value)

const percentage = (obtain / total) * 100

console.log(percentage)

 let result=""
 if (!obtain || !total) {
   document.getElementById("result").innerText =
   "Obtain Marks & Total Marks are required"
   return;
}
 
 else{switch (true) {
    case (percentage > 100 || percentage < 0):
        result="Invalid Marks"
        break;
        case(percentage>= 80):
        result="A+ Grade"
         break;

        case(percentage>= 70):
        result="A Grade"
         break;
        case(percentage>= 50):
        result="C Grade"
         break;
         case(percentage>= 40):
        result="D Grade"
         break;
         case(percentage>= 33):
        result="E Grade"
         break;

    default:
        result=" Failed😂"
        break;
 }
 document.getElementById("result").innerText= username +" ," +" your percentage is " + percentage  +"% and your grade is "  + result

    
 }
 
}