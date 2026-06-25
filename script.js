function converter(){
 let opcao,valor,total;
 opcao=parseInt(document.getElementById("txtopcao").value);
 valor=parseInt(document.getElementById("txtvalor").value);

 switch(opcao){
case 1:
total=valor/5.20
resultado.innerHTML="resultado Us$= "+total.toFixed(2);
break;

 case 2:
    total=valor/5.91;
    resultado.innerHTML="Resultado €= "+total.toFixed(2);
break;

default:
    resultado.innerHTML="opcao invalida";
 }
}