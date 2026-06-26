const request = require("request")

const forecast = (latitude, longtitude, callback) => {

    //   const url = "https://api.weatherapi.com/v1/current.json?key=7f97e74ef23b418c97a155211230503&q=" + latitude + "," + longtitude

request({ url, json: true }, (error, response) => {

        if (error) {
               console.log(error)
            callback("unable to connect weather api service", undefined)

        } else if (response.body.error) {

            callback(response.body.error.message, undefined)

        } else {

            callback(undefined,
                "Country : " + response.body.location.country +
                "\n/Temperature : " + response.body.current.temp_c +
                "\n/Latitude : " + response.body.location.lat +
                "\n/Longitude : " + response.body.location.lon
            )

        }

    })

}

module.exports = forecast