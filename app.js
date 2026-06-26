const forecast = require("./data1/forecast")
const geocode = require("./data1/geocode")

const country = process.argv[2]

geocode(country, (error, data) => {

    if (error) {
        return console.log(error)
    }

    forecast(data.latitude, data.longtitude, (error, data) => {

        if (error) {
            return console.log(error)
        }

        console.log(data)

    })

})