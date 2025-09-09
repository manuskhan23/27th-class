document.write("<h1><u>Hello JS</u></h1>")
document.write("<ul><li>chal</li><li>chalo</li></ul>") 
var age = +prompt("enter you age")
if (age>=18) {
    document.write("you are elegibal for cnic <br>")
} else {
    document.write("you are not elegibal for cnic <br>")
}
var table=+prompt("enter table number")
document.write(table+" * 1 = " +table*1 + "<br>")
document.write(table+" * 2 = " +table*2 + "<br>")
document.write(table+" * 3 = " +table*3 + "<br>")
document.write(table+" * 4 = " +table*4 + "<br>")
document.write(table+" * 5 = " +table*5 + "<br>")
document.write(table+" * 6 = " +table*6 + "<br>")
document.write(table+" * 7 = " +table*7 + "<br>")
document.write(table+" * 8 = " +table*8 + "<br>")
document.write(table+" * 9 = " +table*9 + "<br>")
document.write(table+" * 10 = " +table*10 + "<br>")
var usercity=prompt("enter city")
if (usercity == "karachi") {
    document.write("allow <br>")
} else if(usercity == "lahore"){
    document.write("allow <br>")
} else if(usercity == "multan"){
    document.write("allow <br>")
}
    else {
    document.write("not allow <br>")
}
var rn=prompt("enter roll no")
if(rn !== "12345"){
    document.write("you are allow<br>")
}
else{
    document.write("you are not allow<br>")
}
var per=+prompt("enter percentage")
if (per >= 80) {
    document.write("A+ Grade")
}else if (per >= 70) {
    document.write("A Grade")
}
else if (per >= 60) {
    document.write("B Grade")
}
else if (per >= 50) {
    document.write("C Grade")
}
else if (per >= 40) {
    document.write("D Grade")
}
else {
    document.write("sorry you are fail.")
}
var weight=prompt("enter your weight")
var time=prompt("enter your time")
if (weight > 100 && time < 6) {
    alert("Come to our tryout!");
    }
else {
    alert("Come to our cookout!");
}