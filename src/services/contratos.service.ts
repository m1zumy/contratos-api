import zod = require("zod");

const { getContratos } = require("../repositories/contratos.repository");


interface Contrato {
    numero_contrato: String;
    razao_social: string;
    local_trabalho: string;
    filial: string;
    data_contrato: string;
    fase: string;   
    valor_total_contrato: string;
    itens: Item[];
}

interface Item {
item: string;
produto: string;
quantidade: string;
data_inicio: string;
data_termino: string;
valor_unitario: string;
valor_total_item: string;
depreciacao: string;
custo_total: string;
}


interface Filtros {
    cliente?: string;
    local?: string;
    contrato?: string;
    produto?: string;
    item?: string;
    fase?: string;
    filial?: string;
}

function filtrarLinhas(linhas: any[], filtros: Filtros) {
    return linhas.filter((linha: any) => {
        if (!linha["Nro. Contrato"]) return false;

        if (filtros.cliente) {
            const razao = String(linha["Razão Social"] || "").toLowerCase();
            if (!razao.includes(filtros.cliente)) return false;
        }
        if (filtros.local) {
            const local = String(linha["Local Trabalho"] || "").toLowerCase();
            if (!local.includes(filtros.local)) return false;
        }
        if (filtros.contrato) {
            const nro = String(linha["Nro. Contrato"] || "").trim();
            if (nro !== filtros.contrato) return false;
        }
        if (filtros.produto) {
            const produto = String(linha["Produto"] || "").toLowerCase();
            if (!produto.includes(filtros.produto)) return false;
        }
        if (filtros.item) {
            const item = String(linha["Item"] || "").toLowerCase();
            if (!item.includes(filtros.item)) return false;
        }
        if (filtros.fase) {
            const fase = String(linha["Fase Contrato"] || "").toLowerCase();
            if (!fase.includes(filtros.fase)) return false;
        }
        if (filtros.filial) {
            const filial = String(linha["Filial"] || "").toLowerCase();
            if (!filial.includes(filtros.filial)) return false;
        }

        return true;
    });
}

function getContratosService(linhas: any) {
    const mapa: Record<string, Contrato> = {};

    linhas.forEach((linha: any) => {
        const numeroContrato = linha["Nro. Contrato"];
        const razaoSocial = linha["Razão Social"];
        const localTrabalho = linha["Local Trabalho"];
        const filial = linha["Filial"];
        const dataContrato = linha["Data Contrato"];
        const fase = linha["Fase Contrato"];
        const valorTotalContrato = linha["Valor Total (Contrato)"];
 
    if (!mapa[numeroContrato]) {
        mapa[numeroContrato] = {
            numero_contrato: numeroContrato,
            razao_social: razaoSocial,
            local_trabalho: localTrabalho,
            filial: filial,
            data_contrato: FormatarData(dataContrato),
            fase: fase,
            valor_total_contrato: FormatarMoeda(valorTotalContrato),
  

            itens: [],
        }
    }

    mapa[numeroContrato].itens.push({
        item: linha["Item"],
        produto: linha["Produto"],
        quantidade: linha["Quantidade"],
        data_inicio: FormatarData(linha["Data Início"]),
        data_termino: FormatarData(linha["Data Término"]),
        valor_unitario: FormatarMoeda(linha["Valor Unitário (Venda)"]),
        valor_total_item: FormatarMoeda(linha["Valor Total (Produto-Venda)"]),
        depreciacao: FormatarMoeda(linha["Depreciação (Item/Qtde)"]),
        custo_total: FormatarMoeda(linha["Custo Total (Item)"])
    })

})


    return Object.values(mapa);
}

async function listarContratos(filtros: Filtros) {
    const linhas = await getContratos();
    const linhasFiltradas = filtrarLinhas(linhas, filtros);
    const contratos = getContratosService(linhasFiltradas);
    return { contratos, totalItens: linhasFiltradas.length };
}

function FormatarMoeda(valor: any) {
    if(!valor && valor !== 0) return ''

    const numeroMilhar: string = valor
    const resultado: string = numeroMilhar.replaceAll(".", "").replace(",", ".")
    const num: number = parseFloat(resultado)
    
    return 'R$ ' + num.toLocaleString('pt-br', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })

}

function FormatarData(valor: any) {
    if(!valor && valor !== 0) return ''

    const regex: RegExp = /^(\d{4})-(\d{2})-(\d{2})$/
    const valorValido = valor.match(regex)

    if (valorValido) {
        return `${valorValido[3]}/${valorValido[2]}/${valorValido[1]}`
    }
    
    return valor;
}

module.exports = { getContratosService, listarContratos};