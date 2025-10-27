const texto = document.getElementById("texto");
    const vocalesElem = document.getElementById("vocales");
    const consonantesElem = document.getElementById("consonantes");
    const totalElem = document.getElementById("total");

    texto.addEventListener("input", () => {
      const valor = texto.value.toLowerCase();
      const letras = valor.match(/[a-záéíóúüñ]/gi) || [];
      const vocales = valor.match(/[aeiouáéíóúü]/gi) || [];
      const consonantes = letras.filter(c => !/[aeiouáéíóúü]/.test(c));

      vocalesElem.textContent = vocales.length;
      consonantesElem.textContent = consonantes.length;
      totalElem.textContent = letras.length;
    });