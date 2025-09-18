let text=document.getElementById("text")
let btn=document.getElementsByClassName("btn")
let ac=document.getElementById("ac")
let c=document.getElementById("c")
let equal=document.getElementById("equal")
let str=""
ac.addEventListener("click",function(){
  str=""
  text.value=str
})
c.addEventListener("click",function(){
  str=str.substring(0,str.length-1)
  text.value=str
})
equal.addEventListener("click",function(){
  str=eval(str)
  text.value=str
})
for(let i=0;i<btn.length;i++){
  btn[i].addEventListener("click",function(){
  str+=btn[i].textContent
  text.value=str
})
}