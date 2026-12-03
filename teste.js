const client = require('node:child_process')
const execSync = require('node:child_process').execSync

//LINUX
/* EXEMPLO DE USO 
TESTE 1
//    execSync("touch a.js")
//    let hmm = 'CLARO'
//    execSync(`echo 'console.log("${hmm}")' > a.js`)
    console.log(execSync('node a.js').toString()) #ISSO CRIOU UM ARQUIVO NESSA PASTA, USOU ECHO PRA INJETAR O CÓDIGO (COM UMA VARIAVEL DAQUI) E O CONSOLE.LOG MOSTROU O TERMINAL CRIADO COM EXEC_SYNC, AINDA PRECISOU DE TO_STRING() PRA FICAR LEGIVEL

TESTE 2 
   let a = execSync("ls").toString().split('\n')
//    let a = execSync("ls").toString().split('') entrega >
//   [
//        's', '1', '\n', 's', '2',
//        '\n', 's', '3', '\n', 't',
//        'e', 's', 't', 'e', '.',
//        'j', 's', '\n'
//   ]
   esse entrega ['s1', 's2', 's3', 'teste.js', ''], array com as pastas || arquivos que apareceram no ls  
//  console.log(a)

TESTE 3
//  let senha = "<senha>" 
// você pode deixar string vazia se já tiver liberado o sudo pelo terminal, é apenas pra caso vc tenha acabado de logar e o sudo esteja pedindo senha, (ALTAMENTE recomendado colocar sua senha fora desse código umavez pra o terminal respeitar todos os sudo vindo de você sem salva-lo aqui)
//  console.log(execSync(`echo ${senha} | sudo -S pacman -Sy`).toString())
FIM EXEMPLO DE USO */

//PLSS LEMBRA DE USAR ISSO PRA TREINAR QUANDO ACHAR ALGO INTERESSANTE E ISSO BATER NA SUA CABEÇA T-T
