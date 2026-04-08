const segundos = 1000;
const minutos = segundos * 60;
const hora = minutos * 60;
const dia = hora * 24;

const anoAtual = new Date().getFullYear();
const mesAtual = new Date().getMonth();
const diaAtual = new Date().getDate();

var diaAlface = new Date(anoAtual, 3, 12);
var Data = new Date(anoAtual, mesAtual, diaAtual);

let delta = diaAlface.getTime() - Data.getTime();

if (delta < 0) {
    diaAlface.setFullYear(anoAtual + 1);
    console.log(diaAlface)
    delta = diaAlface.getTime() - Data.getTime();
    document.getElementById("Data").innerHTML = "Faltam " + Math.floor(delta / dia) + " dia(s) para o dia das verduras!";
} else if (delta == 0) {
    document.getElementById("Data").innerHTML = "HOJE É O DIA DAS VERDURAS!!!🎉🎊";
} else {
    document.getElementById("Data").innerHTML = "Faltam " + Math.floor(delta / dia) + " dia(s) para o dia das verduras!";
}