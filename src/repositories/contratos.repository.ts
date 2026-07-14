
const { supabase } = require("../plugins/supabase");
async function getContratos() {

    const { data, error } = await supabase.from('Contratos').select('*');
    if (error) {
        throw new Error('Erro ao buscar contratos: ' + error.message);
    }
    else {
        return data;
    }
}

module.exports = { getContratos };