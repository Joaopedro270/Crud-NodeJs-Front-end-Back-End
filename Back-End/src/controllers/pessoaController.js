const db = require('../config/db');

//listar
exports.listar = (req, res) =>{
    const query = 'select * from pessoas';

    db.execute(query, (err, results) =>{
        if (err){
            console.log('Erro ao listar informações');
            res.send('Não foi possivel listar as informações')
        }
        return res.send(results);
    });
};

//criar
exports.criar = (req, res) =>{
    const { nome, sobrenome } = req.body;
    const query = 'insert into pessoas (nome, sobrenome) values (?, ?)'

    db.execute(query, [nome, sobrenome], (err) => {
        if (err) {
            console.log('Erro ao realizar a criação')
        }
        return res.send('Dados adicionados com sucesso');
    });
};

//atualizar
exports.atualizar = (req, res) => {
    const {id} = req.params;
    const {nome, sobrenome} = req.body;
    const query = 'update pessoas set nome = ?, sobrenome = ? where id = ?';

    db.execute(query, [nome, sobrenome, id], (err) =>{
        if (err) {
            console.log('Erro ao tentar atualizar');
            res.send('Não foi possivel atualizar os dados');
        }
        return res.send('Dados atualizados com sucesso');
    });
};

//deletar
exports.deletar = (req, res) => {
    const {id} = req.params;
    const query = 'delete from pessoas where id = ?';

    db.execute(query, [id], (err) => {
        if (err) {
            console.log('Erro ao deletar Pessoa');
            res.send('Não foi possivel deletar essa pessoa');
        };
        return res.send('Pessoa deletada com sucesso');
    });
};
