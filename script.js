function btn(){
    var n1=Number(cal.num1.value);
    var n2=Number(cal.num2.value);
    var s;
    var n= cal.op.value;
    switch(n){
        case "+":
            s=n1+n2;
            break;
        case"-":
            s=n1-n2;
            break;
        case "*":
            s=n1*n2;
            break;
        case "/":
            s=n1/n2;
            break;
        default:
            s="Invalid operator"
    }
    document.getElementById("ans").innerHTML=s;
}