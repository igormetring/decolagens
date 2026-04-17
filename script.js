class VooSeguro {
    #codigo;
    #combustivel;

    constructor(codigoPassado) {
        this.#codigo = codigoPassado;
        this.#combustivel = 100;
    }

    get lerCombustivel() {
        return `O tanque do voo ${this.#codigo} está em ${this.#combustivel}%`;
    }

    set abastecer(quantidade) {
        if (quantidade < 0) {
            console.log("Erro de segurança: Não é possível tirar combustível!");
        } else if (this.#combustivel + quantidade > 100) {
            console.log("Erro: O tanque vai transbordar! Limite é 100%.");
        } else {
            this.#combustivel += quantidade;
            console.log(`Abastecimento concluído. Novo nível: ${this.#combustivel}%`);
        }
    }

    gastar(quantidade) {
        if (this.#combustivel - quantidade < 0) {
            console.log("Erro: O combustível não pode ficar negativo!");
            this.#combustivel = 0;
        } else {
            this.#combustivel -= quantidade;
            console.log(`Voo realizado! Combustível restante: ${this.#combustivel}%`);
        }
    }
}

const vooVip = new VooSeguro("VIP-001");

const painel = document.getElementById("painelCombustivel");
const btnGastar = document.getElementById("btnGastar");
const btnAbastecer = document.getElementById("btnAbastecerSeguro");

function atualizarTela() {
    painel.innerText = vooVip.lerCombustivel;
}

btnAbastecer.addEventListener("click", () => {
    vooVip.abastecer = 10;
    atualizarTela();
});

btnGastar.addEventListener("click", () => {
    vooVip.gastar(15);
    atualizarTela();  
});


