const express= require('express')
/*express is a function and app is a object 
app the object gives you acces to all the methods provided by th express package
*/
const app= express();
const PORT =3000;

app.get('/home', function process(req,res){
    res.send("a get request through express");
})

app.get('/', function process(req,res){
    res.send("a get request through express for /");
})


app.listen(PORT, ()=>{
    console.log("server has started")
})


