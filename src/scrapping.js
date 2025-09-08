const YoutubeMusicApi = require('youtube-music-api')

const api = new YoutubeMusicApi()
api.initalize() // Retrieves Innertube Config
.then(info => {
	api.getSearchSuggestions("dheere ").then(result => {
		/*[
		  'ne deve ne kush',
		  'ne deve ne kush canlı',
		  'ne deve ne kush lyrics',
		  'ne deve ne kush konser',
		  'ne deve ne kush cover',
		  'ne deve ne kush sözleri',
		  'ne deve ne kush akor'
		]*/
		console.log(result)
	})
    // api.search("dheere", "song").then(result => console.log(result)) // just search for songs
    .catch(err => {
        console.error('Error fetching search suggestions:', err)
    })  
})
.catch(err => {
    console.error('Error initializing YouTube Music API:', err)
})