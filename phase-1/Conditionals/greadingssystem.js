let num =parseInt(prompt("Enter your marks "));
if(num>=90&&num<=100){
    document.write("A");

}else if(num>=75&&num<=90){
    document.write("B");

}else if(num>=50&&num<=74){
    document.write("C");

}else if(num<=50){
    document.write("Fail");

}else{
    document.write("invalid");
}

//  Create a simple grading system:
// - 90+ → A
// - 75+ → B
// - 50+ → C
// - below 50 → Fail