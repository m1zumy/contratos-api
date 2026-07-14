const { getContratos } = require("../repositories/contratos.repository");


interface Contrato {
    numero_contrato: String;
    razao_social: string;
    local_trabalho: string;
    filial: string;
    data_contrato: Date;
    data_inicio: Date;
    data_termino: string;
    fase: string;
    quantidade_itens: number;
    valor_total_contrato: number;
    valor_total_contrato_num: number;
    itens: Item[];
}

interface Item {
item: string;
}


function getContratosService(linhas: any) {
    const mapa: Record<string, Contrato> = {};

    linhas.forEach((linha: any) => {
        const numeroContrato = linha["Nro. Contrato"];
        const razaoSocial = linha["Razão Social"];
        const localTrabalho = linha["Local Trabalho"];
        const filial = linha["Filial"];
        const dataContrato = linha["Data Contrato"];
        const dataInicio = linha["Data Início"];
        const dataTermino = linha["Data Término"];
        const fase = linha["Fase"];
        const quantidadeItens = linha["Quantidade de Itens"];
        const valorTotalContrato = linha["Valor Total do Contrato"];
        const valorTotalContratoNum = linha["Valor Total do Contrato Num"];

    if (!mapa[numeroContrato]) {
        mapa[numeroContrato] = {
            numero_contrato: numeroContrato,
            razao_social: razaoSocial,
            local_trabalho: localTrabalho,
            filial: filial,
            data_contrato: dataContrato,
            data_inicio: dataInicio,
            data_termino: dataTermino,
            fase: fase,
            quantidade_itens: quantidadeItens,
            valor_total_contrato: valorTotalContrato,
            valor_total_contrato_num: valorTotalContratoNum,

            itens: [],
        }
    }

    mapa[numeroContrato].itens.push({
        item: linha["Item"]
    })

})


    return Object.values(mapa);
}

async function listarContratos() {
    try {
        const linhas = await getContratos();
        return getContratosService(linhas);
    } catch (error) {
        throw new Error("Erro ao buscar contratos: ");
    }
}

module.exports = { getContratosService, listarContratos};