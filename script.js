function show(){
    let nombre = document.getElementById("nombre").value; 
    if(nombre == "Василиса" ||
        nombre == "василиса" ||
        nombre == "Vasilisa" ||
        nombre == "vasilisa" 
    ){
        window.open("PagV.html")
     window.close()
    }else{
        alert('User '+ nombre + ' is not registred in the server, try again' )
    }

}


