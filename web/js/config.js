const SUPABASE_URL = 'https://zctanrlwqmuofepnrmmr.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpjdGFucmx3cW11b2ZlcG5ybW1yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyODMwNTksImV4cCI6MjA4OTg1OTA1OX0.m1G6n6IGxXVgSOMfaC6dtMYpC9ms5CEKOiCEYOvWJw4';

async function supabaseQuery(tabela, metodo, dados = null, id = null) {
    let url = `${SUPABASE_URL}/rest/v1/${tabela}`;
    if (id) url += `?id=eq.${id}`;

    const options = {
        method: metodo,
        headers: {
            'apikey': SUPABASE_KEY,
            'Authorization': `Bearer ${SUPABASE_KEY}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
        }
    };

    if (dados) {
        options.body = JSON.stringify(dados);
    }

    try {
        const resposta = await fetch(url, options);
        if(!resposta.ok){
            const erroDetalhes = await resposta.json();
            console.error('Erro no Banco de Dados: ', erroDetalhes);
            throw new Error(erroDetalhes.message || 'Erro na requisição');
        }

        const resultado = await resposta.json();

        if (Array.isArray(resultado)) {
            return resultado;
        } else if (resultado && typeof resultado === 'object') {
            return [resultado];
        } else {
            return [];
        }

    } catch (erro) {
        console.error('Erro na requisição:', erro);
        // return [];
        throw erro;
    }
}