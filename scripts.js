
const convertButton = document.querySelector(".convert-button");

async function convertValue() {

    const cotacaoBRL = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,GBP-BRL,BTC-BRL").then(response => response.json());
    const cotacaoUSD = await fetch("https://economia.awesomeapi.com.br/last/BRL-USD,EUR-USD,GBP-USD,BTC-USD").then(response => response.json());
    const cotacaoEUR = await fetch("https://economia.awesomeapi.com.br/last/BRL-EUR,USD-EUR,GBP-EUR,BTC-EUR").then(response => response.json());
    const cotacaoGBP = await fetch("https://economia.awesomeapi.com.br/last/BRL-GBP,USD-GBP,GBP-USD,BTC-GBP").then(response => response.json());
    const cotacaoBTC = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=brl,usd,gbp,eur").then(response => response.json());

    const coinMain = document.querySelector(".coin-main").value;
    const coinConverter = document.querySelector(".coin-converter").value;
    const inputValue = parseFloat(document.querySelector(".input-value").value);
    const resultValue = document.querySelector(".input-result-value");
    const resultConvert = document.querySelector(".result-convert");

    if (!inputValue || coinMain === "selecione" || coinConverter === "selecione") {

        resultValue.innerHTML = "0,00";
        resultConvert.innerHTML = "0,00";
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
            }).format(inputValue / cotacaoBRL.USDBRL.high);
        }
        if (coinConverter === "euro") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue / cotacaoBRL.EURBRL.high);
        }
        if (coinConverter === "libra") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-GB", {
                style: "currency",
                currency: "GBP"
            }).format(inputValue / cotacaoBRL.GBPBRL.high);
        }
        if (coinConverter === "bitcoin") {
            resultConvert.innerHTML = "₿ " + (inputValue / cotacaoBRL.BTCBRL.high).toFixed(8);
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
            }).format(inputValue / cotacaoUSD.BRLUSD.high)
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
            }).format(inputValue / cotacaoUSD.EURUSD.high)

        }
        if (coinConverter === "libra") {

            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue / cotacaoUSD.GBPUSD.high)
        }
        if (coinConverter === "bitcoin") {
            resultConvert.innerHTML = "₿ " + (inputValue / cotacaoUSD.BTCUSD.high).toFixed(8);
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
            }).format(inputValue / cotacaoEUR.BRLEUR.high)
        }
        if (coinConverter === "dolar") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputValue / cotacaoEUR.USDEUR.high)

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
            }).format(inputValue / cotacaoEUR.GBPEUR.high)
        }
        if (coinConverter === "bitcoin") {
            resultConvert.innerHTML = "₿ " + (inputValue / cotacaoBTC.EURBTC.high).toFixed(8);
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
            }).format(inputValue / cotacaoGBP.BRLGBP.high)
        }
        if (coinConverter === "dolar") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputValue / cotacaoGBP.USDGBP.high)

        }
        if (coinConverter === "euro") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue / cotacaoGBP.EURGBP.high)

        }
        if (coinConverter === "libra") {

            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "GBP"
            }).format(inputValue)
        }
        if (coinConverter === "bitcoin") {
            resultConvert.innerHTML = "₿ " + (inputValue / cotacaoGBP.BTCGBP.high).toFixed(8);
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
            }).format(inputValue * cotacaoBTC.bitcoin.brl)
        }
        if (coinConverter === "dolar") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(inputValue * cotacaoBTC.bitcoin.usd)

        }
        if (coinConverter === "euro") {
            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "EUR"
            }).format(inputValue * cotacaoBTC.bitcoin.eur)

        }
        if (coinConverter === "libra") {

            resultConvert.innerHTML = new Intl.NumberFormat("en-UK", {
                style: "currency",
                currency: "GBP"
            }).format(inputValue * cotacaoBTC.bitcoin.gbp)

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
