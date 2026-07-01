import inquirer from "inquirer";
import qrcode from "qrcode-terminal";
import chalk from "chalk";

// Definição das perguntas interativas do terminal
const promptQuestions = [
    {
        name: "link",
        type: "input",
        message: chalk.cyan("Digite a URL ou o texto que deseja transformar em QR Code:"),
        validate: (input) => input.trim() !== "" ? true : "O campo não pode ficar vazio!"
    },
    {
        name: "type",
        type: "select", // Ajustado para compatibilidade com Inquirer v10+
        message: chalk.cyan("Escolha o tamanho de exibição do QR Code no terminal:"),
        choices: ["Normal (Ideal para a maioria dos terminais)", "Compacto (Linhas menores)"]
    }
];

async function generateQRCode(text, isSmall) {
    console.log(chalk.green("\n✨ Seu QR Code foi gerado com sucesso:\n"));
    
    // Configura o tamanho e gera o QR Code impresso no terminal
    qrcode.generate(text, { small: isSmall }, function (qrcodeStr) {
        console.log(qrcodeStr);
    });
    
    console.log(chalk.yellow(`\nPayload processado: ${text}\n`));
}

async function main() {
    console.clear();
    console.log(chalk.bold.magenta("===================================================="));
    console.log(chalk.bold.magenta("📱 SANTIRINE TECH - GERADOR DE QR CODE PARA E-COMMERCE 📱"));
    console.log(chalk.bold.magenta("====================================================\n"));

    try {
        const answers = await inquirer.prompt(promptQuestions);
        const isSmall = answers.type === "Compacto (Linhas menores)";
        
        await generateQRCode(answers.link, isSmall);
        
    } catch (error) {
        console.error(chalk.red("Ocorreu um erro ao processar o terminal:"), error);
    }
}

main();