// let fruits ="apple"
// console.log(fruits)
// let array = ['karthik','harshith',55,{name:"kalyan"}]
// console.log(array)
                                //dialog box
//alert
//prompt
//confirm
//  alert('this is an alert')

// var has=prompt("enter your name")
// document.write(has)
// confirm("your tickets are conformed")

    // var women = confirm('are you women')
    // if(women)
    // {
    //     var name = prompt("enter your name")
    //     document.write('Hello Madam.'+ name + 'Welcome to my page')
    // }
    // else{
    //     var name = prompt("enter your name")
    //     document.write('Hello Mr.'+name+ 'welcome to my page')
    // }
                                   //Type conversion
    // var a="55"
    // var b= 44
    // document.writeln(typeof a)
    // document.writeln(typeof b)     
    // var x=parseInt(a)
    // document.writeln(typeof x)
    // var y=String(b)
    // document.writeln(typeof y)
                               //switch case
    // var a = prompt("enter the value of a")
    // var b = prompt('enter the value of b')
    // var c=prompt('enter the charecter ')
    // switch (c) {
    //     case '+':
    //         var res= a+b
    //         parseInt(res)
    //         document.writeln(res)
    //         break;
    //     case '-':
    //          var res= a-b
    //          parseInt(res)
    //          document.writeln(res)
    //          break;
             
             
    //     case '*':
    //             var res= a*b
    //             parseInt(res)
    //             document.writeln(res)
    //             break;
    //     case '/':
    //         var res= a/b
    //         parseInt(res)
    //         if(b!=0)
    //         {
    //         document.writeln(res)
    //         }
    //         else
    //         {
    //             document.writeln("something is wrong")
    //         }
    //         break;              
    
    //     default:  
    //         break;
    // }
                                //functions
    // function karthik()
    // {
    //      document.writeln("Hi I'm karthik")

    // } 
    // karthik();
    // karthik();
    // karthik();
    // karthik();
    // karthik();
    // karthik();

                                           //scopes
    // 1.global scopes
    // 2.function scopes
    // 3.block scopes      
                                          //return values
                                          //function expression
                                          //anonymous functions
                                          //function with parameters and return values
    // //function expression
    //    var a = function karthik()
    //    {
    //     document.writeln("i'm karthik.how can i help you brou....")
        
    //    }                                                                      
    //    a();
//     //Anonymous function

//   var b = function()
//   {
//     document.writeln("i'm karthik.how can i help you")
//   }
//   b();
// //return values
// function karthik(a, b)
// {
//     return a+b+"<br>"
// }
// document.writeln(karthik(10,20))
// function karthik1(x,y)
// {
//       return document.writeln("I like" + x + "and I like" + y )
// }
// karthik1(10,20);
// var name=prompt("enter the name of your's")
// function karthik(a)
// {
//     return document.writeln("Hello Welcome"+ a)
// }
// karthik(name);
                    //   Methods in javascript
      
                    
    // //  push =(adds one r more elements to the array at the last and gives the new lenght)
    // let karthik= ["karthik","harshith","these guys like football"]
    // document.writeln(karthik +"<br>")
    // karthik.push("sivaiah")
    // document.writeln(karthik) 


    // // pop 
    // let karthik= ["karthik","harshith","these guys like football"]
    // document.writeln(karthik +"<br>")
    // karthik.pop()
    // document.writeln(karthik)

  //   // shift
//     let karthik= ["karthik","harshith","these guys like football"]
//     document.writeln(karthik +"<br>")
//    karthik.shift()
//    document.writeln(karthik +"<br>")
    

  //       //  unshift
  //   let karthik= ["karthik","harshith","these guys like football"]
  //   document.writeln(karthik +"<br>")
  //  karthik.unshift("karthik")
  //  document.writeln(karthik +"<br>") 


// // concat
// let khsim=["karthik","harshith","these guys like football"]
// let karthik= [11,22,33,44,55]
  

// let combined=khsim.concat(karthik)
// document.writeln(combined)

// //join
// var team=['k','a','r','t','h','i','k']
// var myteam= team.join('')
// document.writeln(myteam)

// //slice
// let kalyan=[10,20,30,40,50,60,70,80,90]
// let myname=kalyan.slice(0,4)
// document.write(myname+"<br>")
// document.writeln(kalyan)

//splice
// // removing and replacing
// let name=[10,20,30,40,50,60,70,80,90]
// let myname=name.splice(0,4,'karthik is a good boy',"hi i'm karthik you known")
// document.write(name+"<br>")
// document.write(myname)


// // indexof()
// let a=[10,203,40,50,60,7,70,80]
// //  document.write(a.indexOf(203))
// let ab=a.indexOf(100)
// if(ab==-1)
// {
//     a.push(100)
// }
// document.write(a)


  //forEach()
  // let scores=[10,20,30,4,50,60,70]
  // let students=["karthik","harshth","khasim","chandu"]
  // students.forEach(function(name,b){
  //   document.write(b+1+'.'+name+"</br>")

  // })
  // scores.forEach(function(item){
  //       document.write(item*2+"<br>")
  // })
       
    //       // multidimentional array

    // let marks= [ [['karthik','khasim','harshith','vani'],['rohit','kholi','anushka','thamanna']],[1,2,3,4,5],[5,6,7,8,9],[10,20,30,40,50]]
    // document.write(marks[1][0])
    // document.write("three dimentional printing",marks[0][0][1])

              // string method

              // // split method

              // let names= 6
              
              // document.write(names.split(""))


              // // trim
              // let name= "                  ramash            "
              // document.write(name)
              // console.log(name.trim())


              // // charAt()

              // let name= "karthik"
              // document.write(name.charAt(2))

              // substring()

              // let name= "harshith"
              // document.write(name+ "<br>")
              // document.write(name.substring(5,7))

              // replace()

              // let name= "karthik"
              // document.write(name.replace())

              // toupperCase()

              // var name="karthiik"
              // var names=name.toUpperCase()
              // document.write(names)

              // // toLowerCase()
              //  var name="KHASIM"
              //  document.write(name.toLowerCase())
     

              //  Loops

              // ...repetition and automation
              // ...iteration over data
              //...cotrol flow
              //...Data manipulation


              // //for loop

              // for(let i=0;i<=10;i++)
              // {
              //   document.write("Karthi speaking skills are very good","<br>")
              // }

              // // while
              // let i=0
              // while(i<10)
              // {
              //    document.write("Karthi speaking skills are very good","<br>")
              //   i++
              // }

              // do- while
              //  let i=10
              // do{

              //    document.write("Karthi speaking skills are very good","<br>")
              //    i--
              // }
              // while(i>0)

              // let amount  =100
              // let intrest=2
              // let days=30

              // for(let i=0;i<=days;i++)
              // {
              //   if(i%4===0)
              //   {
              //     amount+=intrest
              //  
              // }
              // document.write(amount)
               
               
            //innerText
            //textContent
            //getElementById
            //getElementBy


        //  document.addEventListener("DOMContentLoaded", function () {

        //  document.getElementById("practice").textContent = "<h1>Hi I am a Karthik....</h1>";
        // });


        // const tagtest= document.getElementsByTagName("p")[1]
        // console.log(tagtest)
        // tagtest.textContent ="I am a good boy"
        // console.log(tagtest)


        // querrySelector(using this we are able to change all like tags,id,class in terms of css names)
        // querrySelectorAll(if there are number same tage or id ...etc using this we can change )
        // const ele= document.querySelector(".karthik")
        // ele.textContent = "kjdbfcjkwhNDivhcnei"
        // 
        // 
        // 
        // // innerText VS textContent


        // const tag = document.querySelector("p")
        // console.log(tag.innerText)
        // console.log(tag.textContent)
         

        // // atribute

        // //  const atribute= document.querySelector("header").attributes.id
        // //  const atribute= document.querySelector("header").attributes.id.value
        // //  const atribute= document.querySelector("header").attributes.id.name
        // //  const atribute= document.querySelector("header").attributes.class.value
        //  const atribute= document.querySelector("header").attributes.class.name
        //  console.log(atribute)
      

        // // set attribute
        // const tag = document.querySelector("div")
        // tag.setAttribute("Style","background-color:blue;")


        // // removeattribute

        // const target= document.querySelector(".karthik")
        // target.removeAttribute("class")

        // //css in java script

        // const target=document.querySelector("div").style.backgroundColor = "blue"


        // events and event listeners
      //  1.mouse Event
      //  2.keyboard Event
      //  3.form Event


      // 1.mouse events 


      // ... click 
      // ... dblclick
      // ...mouseover
      // ...mouseout
      //...mouseenter
      //...mouseleave
      //...mousedown
      //...mouseup



      //2.keyboard events


      //...kedown
      //...keyup
      //...keypress


      // 3.Foc:\Users\karth\OneDrive\Desktop\html\nav bar.htmlrm Events


      //....submit
      //....reset
      //...focus
      //...blur
      //...change
      //....input

    //   let change=function()
    //   {
    //     document.querySelector("body").style.backgroundColor="blue"
    //     document.querySelector(".home").textContent="normal"
    //     document.querySelector("header").style.background="black"
    //      document.querySelector("header").style.color="#fff"

    //   }
    //  let  normal=function()
    //   {
    //     document.querySelector("body").style.backgroundColor="white"
    //     document.querySelector(".home").textContent="change"
    //      document.querySelector("header").style.background="linear-gradient(180deg,black,lightgray)"
    //      document.querySelector("header").style.color="#fff"


    //   }
    //   function elehover(element){
    //     element.style.backgroundColor="aqua"
    //             element.style.color="white"
    //     // document.querySelectorAll("a").style.="aqua"
    //     }
    //   function eleout(element){
    //     element.style.backgroundColor=" gray"
    //             element.style.color="white"

    //   }


    // Event listeners


  //   //  one method
  //  const example= document.querySelector(".karthik").onclick="functionName()"
     
  //       functionName=function(event)
  //       {
  //             event.preventDefault()
  //             example.style.color="red"
  //       }
  

    //  another method

    // getElementById("example").addEventListener(`click`,functionName)

    //          function functionName()
    //          {
    //              example.style.backgroundColor="red"

    //          }

    // const name=document.querySelector("header")
    // const navbar=document.querySelector("nav")
    // const loginbutton=document.querySelector(".loginface")

    
    // function showlogin()
    // {
    //   name.style.display ="none";
    //   navbar.style.display="none";
    //   loginbutton.style.display="block"
    // }
    // document.querySelector("p").addEventListener('click',hidelogin)
    // function hidelogin(){
    //    name.style.display ="block";
    //   navbar.style.display="block";
    //   loginbutton.style.display="none";
    // }
    // document.querySelector(".submit").addEventListener("mouseover",function(){
    //    this.style.background ="red"
    // })
    //  document.querySelector(".submit").addEventListener("mouseout",function(){
    //    this.style.background ="chocolate"
    // })



    // const form=document.querySelector(".mainForm")
    // const userName=document.querySelector(".name")
    // const userPassword=document.querySelector(".password")
    // const inputDetails=document.querySelector(".inDetails")

    // form.addEventListener("input" , function(eve+nt){
    //     // event.preventDefault() // to stop the refreshing the page if we click the submit button
    //     const myDetails=userName.value // assigning the value of username into mydetails
    //       const myPassword=userName.value
    //       inputDetails.textContent=myDetails
    //       inputDetails.textContent=myPassword
    //     // form.reset()
    // })

    

    // const colorvalue=document.querySelector("#myColor")
    // const boxColor =document.querySelector(".box")

    // colorvalue.addEventListener("change",function(){
    //   boxColor.style.backgroundColor=colorvalue.value
    // })

// const   openNav=document.querySelector(".openNav")
// const  clossNav=document.querySelector(".clossNav")
// const nav=document.querySelector(".nav")
// clossNav.addEventListener("click",function(){
//           nav.classList.add("apple")
//           document.querySelector(".apple").style.display="none"
// })
// openNav.addEventListener("click",function(){
//           nav.classList.add("apple")
//           document.querySelector(".apple").style.display="block"
// })




// const   openNav=document.querySelector(".openNav")
// const  clossNav=document.querySelector(".clossNav")
// const nav=document.querySelector(".nav")
// clossNav.addEventListener("click",function(){
//           nav.classList.toggle("apple")
          
// })


// DATE METHOD  in-built functions are there that are:
      //getDate()             
      // getMonth
      // getFullyear()
      // getHours()
      // getMinutes()
      //getSeconds()

      // setDate
      // setMonth()
      // setFullyear()
      // setHours()
      // setMinutes()
      // setSecond()


      // const today=new Date() 
      // // // document.writeln(today.getDate())
      // document.writeln(today.getMonth())
      // document.writeln(today.getFullYear())
  

      // today.setFullYear(1000)
      // document.writeln(today)
      

                                    // math METHOD



      // Math.ceil()
      //Math.floor()
      // Math.max()
      // Math.round()
      // Math.min()
      // // Math.random()
      

      // const calc= Math.ceil(10.89)
      // document.write("<h1> Calculation:",calc)
      
      // const calc= Math.floor(10.89)
      // document.write("<h1> Calculation:",calc)

      // const calc= Math.round(10.89)
      // document.write("<h1> Calculation:",calc)
      
      
      // const calc= Math.round(Math.random()*100)
      // document.write("<h1> Calculation:",calc);

                                                      

                                        














    


    



    


             

              