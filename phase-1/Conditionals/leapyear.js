let year = 2020;

if((year%100!=0 && year%4==0)||(year%400==0 &&year%2!=0)){
    document.write(year," its leap year ");

}else{
     
document.write(year," its not a leap year ")
}
//  Check whether a year is a leap year.