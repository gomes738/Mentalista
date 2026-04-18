const ALFABETO = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const MAX_RODADAS = 4;

let rodada = 1;
let focoIdx = 0;
let candidatos = Array.from({ length: 4 }, () => [...ALFABETO]);
let letrasAtuais = [...ALFABETO];
let memoriaSelecoes = [];
let letrasPorBloco = []; // Armazena as letras capturadas em cada uma das 4 escolhas

function iniciarJogo() {
    document.getElementById('tela-entrada').classList.add('hidden');
    document.getElementById('tela-jogo').classList.remove('hidden');
    atualizarInterface();
}

function clicarColuna(indice) {
    const largura = (rodada <= 2) ? 5 : 4;
    const matriz = gerarMatriz(largura);
    
    let capturados = [];
    
    if (indice === -1) { 
        // Botão do Z (Coluna Extra)
        capturados = ['Z'];
    } else {
        capturados = matriz.map(linha => linha[indice]).filter(l => l !== undefined);
        // Caso especial R1: Z está com a coluna 1
        if (rodada === 1 && indice === 0 && letrasAtuais.includes('Z')) {
            if (!capturados.includes('Z')) capturados.push('Z');
        }
    }

    candidatos[focoIdx] = candidatos[focoIdx].filter(l => capturados.includes(l));
    memoriaSelecoes.push({indice, capturados});
    focoIdx++;

    if (focoIdx >= 4) {
        concluirRodada();
    } else {
        atualizarInterface();
    }
}

function concluirRodada() {
    let horizontal = [];
    letrasPorBloco = [];

    memoriaSelecoes.forEach(sel => {
        letrasPorBloco.push(sel.capturados);
        horizontal = horizontal.concat(sel.capturados);
    });

    document.getElementById('display-horizontal').innerText = horizontal.join("");

    rodada++;
    focoIdx = 0;
    letrasAtuais = [...horizontal];
    memoriaSelecoes = [];

    if (rodada > MAX_RODADAS) {
        setTimeout(revelarFinal, 1000);
    } else {
        setTimeout(atualizarInterface, 1200);
    }
}

function gerarMatriz(largura) {
    if (rodada === 1) {
        const normais = ALFABETO.filter(l => l !== 'Z');
        let m = [];
        for (let r = 0; r < Math.ceil(normais.length / largura); r++) {
            m.push(normais.slice(r * largura, (r + 1) * largura));
        }
        return m;
    } else {
        let m = [];
        letrasPorBloco.forEach(bloco => {
            const normais = bloco.filter(l => l !== 'Z');
            m.push(normais);
        });
        return m;
    }
}

function atualizarInterface() {
    const largura = (rodada <= 2) ? 5 : 4;
    const matriz = gerarMatriz(largura);

    document.getElementById('txt-etapa').innerText = `Rodada ${rodada} / 4`;
    const ordinais = ["1ª letra", "2ª letra", "3ª letra", "4ª letra"];
    document.getElementById('txt-letra-foco').innerText = ordinais[focoIdx];

    const container = document.getElementById('grid-container');
    container.style.gridTemplateColumns = `repeat(${largura}, 1fr)`;
    container.innerHTML = '';

    const sideContainer = document.getElementById('side-container');
    sideContainer.innerHTML = '';

    matriz.forEach((linha, rIdx) => {
        for (let cIdx = 0; cIdx < largura; cIdx++) {
            const letra = linha[cIdx] || '';
            const div = document.createElement('div');
            div.className = 'celula-letra';
            div.innerText = letra;
            if (!letra) div.style.opacity = '0';
            container.appendChild(div);
        }

        if (rodada === 1) {
            if (rIdx === matriz.length - 1) {
                for(let i=0; i<largura; i++){
                    const d = document.createElement('div');
                    d.className = 'celula-letra' + (i===0 ? ' celula-z' : '');
                    d.innerText = (i===0 ? 'Z' : '');
                    if(i!==0) d.style.opacity = '0';
                    container.appendChild(d);
                }
            }
        } else {
            const temZ = letrasPorBloco[rIdx] && letrasPorBloco[rIdx].includes('Z');
            const zCell = document.createElement('div');
            zCell.className = 'celula-letra celula-z';
            if (!temZ) zCell.style.opacity = '0';
            zCell.innerText = temZ ? 'Z' : '';
            sideContainer.appendChild(zCell);
        }
    });

    const btnContainer = document.getElementById('botoes-container');
    btnContainer.innerHTML = '';
    for (let i = 0; i < largura; i++) {
        const btn = document.createElement('button');
        btn.className = "btn-coluna";
        btn.innerText = i + 1;
        btn.onclick = () => clicarColuna(i);
        btnContainer.appendChild(btn);
    }

    const algumZ = rodada === 1 ? true : letrasPorBloco.some(b => b.includes('Z'));
    if (rodada > 1 && algumZ) {
        const btnZ = document.createElement('button');
        btnZ.className = "btn-coluna btn-z-especial";
        btnZ.innerText = largura + 1;
        btnZ.onclick = () => clicarColuna(-1);
        btnContainer.appendChild(btnZ);
    }

    for (let i = 0; i < 4; i++) {
        const slot = document.getElementById(`slot-${i}`);
        if (candidatos[i].length === 1) {
            slot.innerText = candidatos[i][0];
            slot.classList.add('identificada');
        } else {
            slot.innerText = (i === focoIdx) ? '?' : (slot.innerText === '?' ? '?' : slot.innerText);
            slot.classList.remove('identificada');
        }
    }
}

function revelarFinal() {
    const palavra = candidatos.map(c => c[0] || "?").join("");
    document.getElementById('resultado-palavra').innerText = palavra;
    document.getElementById('tela-jogo').classList.add('hidden');
    document.getElementById('tela-final').classList.remove('hidden');
}