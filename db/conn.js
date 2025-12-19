const {Sequelize} = require('sequelize')

const sequelize = new Sequelize ('toughts2', 'root','91195154',{
    host: 'localhost',
    dialect: 'mysql',
})
try{
    sequelize.authenticate('conectamos com sucesso')
}catch (err){
    console.log(`Não foi possivel conctar erro: ${err}`)
}

module.exports = sequelize