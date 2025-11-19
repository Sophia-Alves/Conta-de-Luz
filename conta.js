function CalcularCusto() {
    let Watts = document.getElementById("Watts");
    let Horas = document.getElementById("Horas");
    let OutkWh = document.getElementById("OutkWh");
    let OutICMS = document.getElementById("OutICMS");

    let watts = Number(Watts.value);
    let horas = Number(Horas.value);

    let kWh = (watts * horas * 30) / 1000;

    let custo = kWh * 0.53;

    let ICMS = (custo * 0.205) + custo

    OutkWh.innerText = "preço kW/h: " + custo.toFixed(2);
    OutICMS.innerText = "ICMS incluso: " + ICMS.toFixed(2);

}