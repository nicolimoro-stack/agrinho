function calcularAgua(){

    let area = Number(document.getElementById("area").value);
    
    let horas = Number(document.getElementById("horas").value);
    
    if(area<=0 || horas<=0){
    
    alert("Preencha corretamente.");
    
    return;
    
    }
    
    let consumo = area*horas*1000;
    
    document.getElementById("resultadoAgua").innerHTML=
    
    `Consumo estimado: <b>${consumo.toLocaleString()} litros/dia</b>`;
    
    }
    
    function calcularIndice(){
    
    let checks=document.querySelectorAll(".check");
    
    let pontos=0;
    
    checks.forEach(item=>{
    
    if(item.checked){
    
    pontos+=20;
    
    }
    
    });
    
    let texto="";
    let dica="";
    
    if(pontos>=80){
    
    texto="🟢 Excelente";
    
    dica="Sua propriedade apresenta boas práticas ambientais. Continue preservando o solo, a água e a biodiversidade.";
    
    }
    
    else if(pontos>=60){
    
    texto="🟡 Boa";
    
    dica="Você está no caminho certo. Avalie investir em irrigação eficiente e ampliar ações de preservação.";
    
    }
    
    else{
    
    texto="🔴 Precisa melhorar";
    
    dica="Implemente coleta seletiva, proteção das nascentes, rotação de culturas e irrigação consciente.";
    
    }
    
    document.getElementById("resultadoIndice").innerHTML=
    
    `
    <h3>Índice: ${pontos}/100</h3>
    
    <p>${texto}</p>
    `;
    
    document.getElementById("dicas").innerHTML=dica;
    
    }