const realToDay = {
    real: 1,
    dolar: 0.20,
    euro: 0.17,
    libra: 0.15,
    bitcoin: 380303
};

const dolarToDay = {
    real: 5.19,
    dolar: 1,
    euro: 0.86,
    libra: 0.74,
    bitcoin: 73300
};
const euroToDay = {
    real: 5.86,
    dolar: 1.16,
    euro: 1,
    libra: 0.86,
    bitcoin: 62800
};
const libraToDay = {
    real: 6.78,
    dolar: 1.35,
    euro: 1.17,
    libra: 1,
    bitcoin: 53700
};
const bitcoinToDay = {
    real: 0.0000026,
    dolar: 0.000013,
    euro: 0.000015,
    libra: 0.000014,
    bitcoin: 1
};
const convertButton = document.querySelector(".convert-button");

function convertValue() {

    const coinMain = document.querySelector(".coin-main").value;
    const coinConverter = document.querySelector(".coin-converter").value;
    const inputValue = parseFloat(document.querySelector(".input-value").value);
    const resultValue = document.querySelector(".input-result-value");
    const resultConvert = document.querySelector(".result-convert");

    if (
        !inputValue ||
        coinMain === "selecione" ||
        coinConverter === "selecione"
    ) {
        resultValue.innerHTML = "R$ 0,00";
        resultConvert.innerHTML = "R$ 0,00";
        return;
    }


    //BRL MAIN
    const brlCurrency = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputValue);

    if (coinMain === "real") {
        resultValue.innerHTML = brlCurrency;

        if (coinConverter === "real") {
            resultConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(inputValue);
        }
        if (coinConverter === "dolar") {

            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputValue / dolarToDay.real);
        }
        if (coinConverter === "euro") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue / euroToDay.real);
        }
        if (coinConverter === "libra") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-GB", {
                style: "currency",
                currency: "GBP"
            }).format(inputValue / libraToDay.real);;
        }
        if (coinConverter === "bitcoin") {
            resultConvert.innerHTML = "₿ " + (inputValue * bitcoinToDay.real).toFixed(8);
        }


    }

    //USD MAIN

    const usdCurrency = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(inputValue);

    if (coinMain === "dolar") {
        resultValue.innerHTML = usdCurrency;

        if (coinConverter === "real") {
            resultConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(inputValue * dolarToDay.real)
        }
        if (coinConverter === "dolar") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputValue)

        }
        if (coinConverter === "euro") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue * euroToDay.dolar)

        }
        if (coinConverter === "libra") {

            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue * libraToDay.dolar)
        }
        if (coinConverter === "bitcoin") {
            resultConvert.innerHTML = "₿ " + (inputValue * bitcoinToDay.dolar).toFixed(8);
        }

    }

    //EUR MAIN

    const eurCurrency = new Intl.NumberFormat("en-UK", {
        style: "currency",
        currency: "EUR"
    }).format(inputValue);

    if (coinMain === "euro") {
        resultValue.innerHTML = eurCurrency;

        if (coinConverter === "real") {
            resultConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(inputValue * euroToDay.real)
        }
        if (coinConverter === "dolar") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputValue * dolarToDay.euro)

        }
        if (coinConverter === "euro") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue)

        }
        if (coinConverter === "libra") {

            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "GBP"
            }).format(inputValue * libraToDay.euro)
        }
        if (coinConverter === "bitcoin") {
            resultConvert.innerHTML = "₿ " + (inputValue * bitcoinToDay.euro).toFixed(8);
        }

    }


    //LIBRA MAIN

    const libraCurrency = new Intl.NumberFormat("en-UK", {
        style: "currency",
        currency: "GBP"
    }).format(inputValue);

    if (coinMain === "libra") {
        resultValue.innerHTML = libraCurrency;

        if (coinConverter === "real") {
            resultConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(inputValue * libraToDay.real)
        }
        if (coinConverter === "dolar") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputValue * dolarToDay.libra)

        }
        if (coinConverter === "euro") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue * euroToDay.libra)

        }
        if (coinConverter === "libra") {

            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "GBP"
            }).format(inputValue)
        }
        if (coinConverter === "bitcoin") {
            resultConvert.innerHTML = "₿ " + (inputValue * bitcoinToDay.libra).toFixed(8);
        }

    }


    //BTC MAIN

    const btcCurrency = "₿ " + (inputValue);

    if (coinMain === "bitcoin") {
        resultValue.innerHTML = btcCurrency;

        if (coinConverter === "real") {
            resultConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
                style: "currency",
                currency: "BRL"
            }).format(inputValue * realToDay.bitcoin)
        }
        if (coinConverter === "dolar") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputValue * dolarToDay.bitcoin)

        }
        if (coinConverter === "euro") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue * euroToDay.bitcoin)

        }
        if (coinConverter === "libra") {

            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "GBP"
            }).format(inputValue * libraToDay.bitcoin)
        }
        if (coinConverter === "bitcoin") {
            resultConvert.innerHTML = "₿ " + (inputValue);
        }

    }



}

convertButton.addEventListener("click", convertValue);


//TROCA DE BANDEIRA
const imgChangeFlagValue = document.querySelector(".coin-main");
const imgChangeFlagConverted = document.querySelector(".coin-converter");

function changeFlag() {

    //Flag e Name Superior

    const inputValueName = document.querySelector(".input-value-name");
    const inputValueFlag = document.querySelector(".input-value-flag");

    if (imgChangeFlagValue.value == "real") {
        inputValueName.innerHTML = "Real";
        inputValueFlag.src = "./assets/brl.png";
    }
    if (imgChangeFlagValue.value == "dolar") {
        inputValueName.innerHTML = "Dolar Americano";
        inputValueFlag.src = "./assets/usd.png";
    }
    if (imgChangeFlagValue.value == "euro") {
        inputValueName.innerHTML = "Euro";
        inputValueFlag.src = "./assets/euro.png";
    }
    if (imgChangeFlagValue.value == "libra") {
        inputValueName.innerHTML = "Libra Esterlina";
        inputValueFlag.src = "./assets/libra.png";
    }
    if (imgChangeFlagValue.value == "bitcoin") {
        inputValueName.innerHTML = "BitCoin";
        inputValueFlag.src = "./assets/bitcoin.png";
    }

    //Flag e Name inferior
    const flagNameConverted = document.querySelector(".result-name");
    const flagConverted = document.querySelector(".currency-flag-converted");

    if (imgChangeFlagConverted.value == "real") {

        flagNameConverted.innerHTML = "Real";
        flagConverted.src = "./assets/brl.png";

    }

    if (imgChangeFlagConverted.value == "dolar") {

        flagNameConverted.innerHTML = "Dólar Americano";
        flagConverted.src = "./assets/usd.png";

    }
    if (imgChangeFlagConverted.value == "euro") {

        flagNameConverted.innerHTML = "Euro";
        flagConverted.src = "./assets/euro.png";

    }
    if (imgChangeFlagConverted.value == "libra") {

        flagNameConverted.innerHTML = "Libra Esterlina";
        flagConverted.src = "./assets/libra.png";

    }
    if (imgChangeFlagConverted.value == "bitcoin") {

        flagNameConverted.innerHTML = "BitCoin";
        flagConverted.src = "./assets/bitcoin.png";

    }
    convertValue()
}

imgChangeFlagValue.addEventListener("change", changeFlag)
imgChangeFlagConverted.addEventListener("change", changeFlag)
