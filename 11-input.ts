function getInfo(){
    console.log("getInfo function call");
     let nameInput=document.getElementById('username') as HTMLInputElement
     const name:string=nameInput.value
     let emailInput=document.getElementById('email') as HTMLInputElement
     const email:string=emailInput.value
     let ageInput=document.getElementById('age') as HTMLInputElement
     const age:string=ageInput.value
     console.log(name,email,age);
     
     
}