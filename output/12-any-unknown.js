"use strict";
// var value:string|number|[]="ali"
var value = "ali";
value = 100;
value = [];
value = true;
value = {};
value1 = 100;
value1 = ["ali"];
value1 = {};
var value1 = "khan";
// console.log(value1.toUpperCase());  eror : 'value1' is of type 'unknown'
// so check it before using it
if (typeof value1 == "string") {
    console.log(value1.toUpperCase());
}
