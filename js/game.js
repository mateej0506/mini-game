
function myfunction() {
    const ime = document.getElementById("firstname").value;
    document.getElementById("poruka").innerText = "Bok " + ime + "!";
}
document.getElementById("registriraj").addEventListener("click", myfunction);

const tajnibroj = Math.floor(Math.random() * 100) + 1;

document.getElementById("pogodi").addEventListener("click", pogodibroj);

function pogodibroj() {
    const unos = Number(document.getElementById("broj").value);
    let poruka = "";

    if (unos === tajnibroj) {
        poruka = "Pogodio si!";
    } else if (unos < tajnibroj) {
        poruka = "Zamišljeni broj je veći!";
    } else if (unos > tajnibroj) {
        poruka = "Zamišljeni broj je manji!";
    }
    document.getElementById("broj").value = "";

    document.getElementById("rezultat").innerText = poruka;
}


