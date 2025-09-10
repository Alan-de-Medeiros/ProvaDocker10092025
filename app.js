const express = require('express')
const app = express()
const port = 3000


app.get('/', (req,res)=>{

    res.send('Aula de Implantação de Sistema é a melhor aula da quarta-feira')

})
app.listen(port, ()=>{
    console.log(`exectando porta: ${port}`)
})