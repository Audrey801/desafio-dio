// 1. Definição da Classe Heroi
class Heroi {
    // O construtor inicializa as propriedades do objeto
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo.toLowerCase(); // Garante consistência na comparação
    }

    // 2. Método atacar
    atacar() {
        let ataque = "";

        // Estrutura de decisão para definir o tipo de ataque
        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "um ataque básico"; // Caso seja um tipo não mapeado
        }

        // 3. Exibição da mensagem de saída requisitada
        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// --- Testando a implementação com diferentes heróis ---

const heroi1 = new Heroi("Gandalf", 2000, "mago");
heroi1.atacar(); // Saída: O mago atacou usando magia

const heroi2 = new Heroi("Aragorn", 87, "guerreiro");
heroi2.atacar(); // Saída: O guerreiro atacou usando espada

const heroi3 = new Heroi("Lee", 32, "monge");
heroi3.atacar(); // Saída: O monge atacou usando artes marciais

const heroi4 = new Heroi("Hanzo", 25, "ninja");
heroi4.atacar(); // Saída: O ninja atacou usando shuriken