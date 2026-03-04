const agora = new Date();
const diasem = agora.getDay();
const dia = String(agora.getDate()).padStart(2, '0');
const mes = String(agora.getMonth() + 1).padStart(2, '0');
const ano = String(agora.getFullYear()).padStart(2, '0');
const hora = agora.getHours();
const min = agora.getMinutes();
const segs = agora.getSeconds();
// Pega todas as informações necessarias e as põe em um const, que garante que elas são imutáveis.

switch(diasem){ // Muda o que será mostrado no terminal, dependendo do dia da semana.
    case(0):
        console.log('Hoje é Domingo.');
        break; // Garante que ele não faça os comandos de baixo.
    case(1):
        console.log('Hoje é Segunda-Feira.');
        break;
    case(2):
        console.log('Hoje é Terça-Feira.');
        break;
    case(3):
        console.log('Hoje é Quarta-Feira.');
        break;
    case(4):
        console.log('Hoje é Quinta-Feira.');
        break;
    case(5):
        console.log('Hoje é Sexta-Feira.');
        break;
    case(6):
        console.log('Hoje é Sábado.');
}

console.log(`${dia}/${mes}/${ano}, ${hora}:${min}:${segs} no horário de Brasília.`)
