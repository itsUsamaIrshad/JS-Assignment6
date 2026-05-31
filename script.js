
let rightnowdate=new Date;
//console.log(new Date())
//let rightnowdate=new Date("2026-12-20T18:03");
//rightnowdate=rightnowdate.toDateString();
//rightnowdate=rightnowdate.toString();
//console.log(rightnowdate.getFullYear())
//console.log( rightnowdate.getHours())
//console.log( rightnowdate.getTime())
//console.log(daynames[rightnowdate()])
//console.log(rightnowdate)

document.getElementById("originalTextBox").innerHTML= "<h4>"+rightnowdate+"</h4>" 

//setTimeout(function(){
//console.log(123)
//},5000)
//setInterval(function(){
  //  console.log("it will run every one second")
//},5000)
dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thrusday","Friday","Saturday"]
//console.log(dayNames[rightnowdate.getDay()])



function showOutput(output)
{
    document.getElementById("output").innerHTML="<b style=color:red>"+ output+"</b>";
}


function inputvalue()
{
    document.getElementById('search').value;
}

//////////// Get Name of Today

function nameOFtoday()
{
    let todayDate = new Date;
   // console.log(todayDate)
    let today = todayDate.getDay();
    //console.log(today)
    let daystart = dayNames[today]
  //  document.getElementById("output").innerHTML="<h2>"+ daystart+ "</h2>";
    showOutput(daystart);
    tellTime1();
}


/////////// Calculate Days Passed Since you born
function calculateDayPassed ()
{
    let dob =document.getElementById("search").value;
    //console.log(dob)
    if(!dob)
    {
        alert("Please Enter Your Date of Birth")
        return;
    }

    let today =new Date();
    let bornDate = new Date(dob);
    // console.log(today);
    // console.log(bornDate);
    let todayTime = today.getTime();
    let bornDateTime = bornDate.getTime();
    // console.log(todayTime)
    // console.log(bornDateTime)
let msDiff =todayTime-bornDateTime;
console.log("msDiff",msDiff)
let dayDiff = msDiff/(1000*60*60*24)/// generate floating number
 console.log(dayDiff);
let html = Math.floor(dayDiff)+"  days have been passed since you born";
showOutput(html);
tellTime1();

}
////////////////////////////////

function nxtbirth()
{
    dob=document.getElementById("search").value;
    if(!dob)
    {
        alert("Please Enter your Next Date of Birth")
        return;
    }
    let next= new Date();
    //console.log(next)
      let nextBirth = new Date(dob)
      //console.log(nextBirth)
      next= next.getTime()
      //console.log(next)
      nextBirth= nextBirth.getTime();
      //console.log(nextBirth)
      let daydiff=nextBirth-next;
       diff = daydiff/(1000*60*60*24);
      let html="Your next Birthday is    "+Math.floor(diff)+"      days is remainig";
      showOutput(html)

}






//////// greet Btn //////// hm function kai andr or us function kai andr call krskty hai
//function greetUser(userName)
//{
//document.getElementById('output').innerHTML="Good Afternoon "+userName;
//showOutput("Good Afternoon "+ userName)
//}


function greetUserBtn()
{
let userName = prompt('What is your Name');
let now= new Date();
//console.log(typeof now)
let hour = now.getHours();

if(hour>4&&hour<12)
{
  msg="Good Morning "  
}
else if (hour>12&&hour<6)
{
    msg="Good Afternoon " 
}
else if(hour>6&&hour<9)
{
    msg="Good Evening "  
}
else
{
    msg="Good Night"  
} 
let message = msg+ "  "+userName;
showOutput(message)
tellTime1();
}
///////////  tellTime 1,2,3
function tellTime1()
{
    now=new Date;
    console.log(now)
    let  hour=now.getHours();
    let min=now.getMinutes();
    let sec = now.getSeconds();

document.getElementById("output").innerHTML+="<br>You Clicked the Button @"+hour+":"+min+":"+sec+"</br>"
}

function tellTime2()
{
    now=new Date;
    console.log(now)
    let  hour=now.getHours();
    let min=now.getMinutes();
    let sec = now.getSeconds();

document.getElementById("output").innerHTML+="<br>You Clicked the Button @"+hour+":"+min+":"+sec+"</br>"
}

function tell3()
{
    now=new Date;
    console.log(now)
    let  hour=now.getHours();
    let min=now.getMinutes();
    let sec = now.getSeconds();

document.getElementById("output").innerHTML+="<br>You Clicked the Button @"+hour+":"+min+":"+sec+"</br>"
}
////////// calculate tax
function textvalue()
{
    var price=+prompt("Enter price")
    if(!price)
    {
        return;
    }
      taxrate= 17;
     //taxcal= price*(17/100);
     //document.getElementById("output").innerHTML=taxcal;
    
   calculateTax(price,taxrate);
   //totaltax=calculateTax(price,taxrate);
  //  html = " Tax :"+ tax;
   let html ="Tax : "+ Math.round(tax)
   showOutput(html);

}
function calculateTax(price,taxrate)
{
    tax=price*(taxrate/100)
return  tax;
//showOutput(tax)


}
//////////////////// calcultate total tax
function mongo()
{
 let price =+prompt("Enter Price")
 if(!price)
 {
     return;
 }
  calTotal(price);
 showOutput(html)
}

function calTotal(price)
{
    if(price<1000)
    {
        taxrate=8;
    }
    else if(price<3000)
    {
        taxrate=17;
    }
    else
    {
        taxrate=24;
    }
     calculateTax(price,taxrate)
    var total=tax+price
    allcal= "Total : "+Math.round(total)
   //return allcal;
    showOutput(allcal)

    }



////////////////////////////////////////////// clear

function clearBtnOne()
{
    document.getElementById("search").value=" ";
}
function clearBtnTwo()
{
    document.getElementById("output").innerHTML=" ";
}






////// //// year in footer Element
var now= new Date ().getFullYear();
//var year= now.getFullYear()
document.getElementById("year").innerHTML =now
