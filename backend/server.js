const express = require('express')

const app = express()
const PORT = 3000

const vehiculos = [
    {
        placa: 'MI-1212',
        tipo: 'Pickup',
        estado: 'Disponible'
    },
    {
        placa: 'MI-2079',
        tipo: 'Pickup',
        estado: 'En uso'
    },
    {
        placa: 'MI-1079',
        tipo: 'Pickup',
        estado: 'Disponible'
    },
    {
        placa: 'MI-3050',
        tipo: 'Sedan',
        estado: 'Mantenimiento'
    }
]

app.get('/vehiculos', (req, res) => {

    const { tipo, estado } = req.query

    let resultado = vehiculos

    if (tipo) {
        resultado = resultado.filter(
            vehiculo =>
                vehiculo.tipo.toLowerCase() === tipo.toLowerCase()
        )
    }

    if (estado) {
        resultado = resultado.filter(
            vehiculo =>
                vehiculo.estado.toLowerCase() === estado.toLowerCase()
        )
    }

    res.json(resultado)
})

app.listen(PORT, () => {
    console.log(`Servidor Express ejecutándose en http://localhost:${PORT}`)
})