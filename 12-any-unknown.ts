// var value:string|number|[]="ali"
var value:any="ali"


value=100

value=[]

value=true;
value={};
value1=100;
value1=["ali"];
value1={}
var value1:unknown="khan";
// console.log(value1.toUpperCase());  eror : 'value1' is of type 'unknown'
// so check it before using it
if(typeof value1=="string"){
 console.log(value1.toUpperCase());
}



