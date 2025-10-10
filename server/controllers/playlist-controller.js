const Playlist = require('../models/playlist-model')
/*
    This is our back-end API. It provides all the data services
    our database needs. Note that this file contains the controller
    functions for each endpoint.
    
    @author McKilla Gorilla
*/
createPlaylist = (req, res) => {
    const body = req.body;
    console.log("createPlaylist body: " + body);

    if (!body) {
        return res.status(400).json({
            success: false,
            error: 'You must provide a Playlist',
        })
    }

    const playlist = new Playlist(body);
    console.log("playlist: " + JSON.stringify(body));
    if (!playlist) {
        return res.status(400).json({ success: false, error: err })
    }

    playlist
        .save()
        .then(() => {
            return res.status(201).json({
                success: true,
                playlist: playlist,
                message: 'Playlist Created!',
            })
        })
        .catch(error => {
            return res.status(400).json({
                error,
                message: 'Playlist Not Created!',
            })
        })
}
readPlaylistById = async (req, res) => {
    await Playlist.findOne({ _id: req.params.id }, (err, list) => {
        if (err) {
            return res.status(400).json({ success: false, error: err })
        }

        return res.status(200).json({ success: true, playlist: list })
    }).catch(err => console.log(err))
}
readAllPlaylists = async (req, res) => {
    await Playlist.find({}, (err, playlists) => {
        if (err) {
            return res.status(400).json({ success: false, error: err })
        }
        if (!playlists.length) {
            return res
                .status(404)
                .json({ success: false, error: `Playlists not found` })
        }
        return res.status(200).json({ success: true, data: playlists })
    }).catch(err => console.log(err))
}
readPlaylistPairs = async (req, res) => {
    await Playlist.find({}, (err, playlists) => {
        if (err) {
            return res.status(400).json({ success: false, error: err })
        }
        if (!playlists.length) {
            return res
                .status(404)
                .json({ success: false, error: 'Playlists not found' })
        }
        else {
            // PUT ALL THE LISTS INTO ID, NAME PAIRS
            let pairs = [];
            for (let key in playlists) {
                let list = playlists[key];
                let pair = {
                    _id: list._id,
                    name: list.name
                };
                pairs.push(pair);
            }
            return res.status(200).json({ success: true, idNamePairs: pairs })
        }
    }).catch(err => console.log(err))
}
updatePlaylistById = async ({body, params: {id}}, res) => {
    console.log("updatePlaylist " + id);

    if (!body) {
        return res.status(400).json({
            success: false,
            error: 'You must provide a Playlist',
        })
    }

	await Playlist.updateOne({_id: id}, body, {useFindAndModify: true, new: true}, (err) => {
		if (err) res.status(400).json({ success: false, error: err })
		return res.status(200).json({ success: true })
	});
}
deletePlaylistById = async({params: {id}}, res) => {
	console.log(`delete playlist ${id}`);
	if (!id) {
        return res.status(400).json({
            success: false,
            error: 'You must provide a Playlist',
        })
	}
	await Playlist.findOneAndDelete({_id: id}, {useFindAndModify: true}, err => {
		if (err) return res.status(400).json({ success: false, error: err })
		return res.status(200).json({ success: true })
	});
}
queryPlaylists = async({query}, res) => {
	console.log(`find playlists that start with ${query.startsWith}`)
	if (!query.startsWith) {
        return res.status(400).json({
            success: false,
            error: 'You must provide a startsWith string',
        })
	}
	Playlist.find({}, (err, playlists) => {
		if (err) return res.status(400).json({ success: false, error: err })
		let lists = []
		for (const list of playlists)
			if (list.name.startsWith(query.startsWith) && !lists.includes(list))
				lists.push(list)
		return res.status(200).json({ success: true, playlists: lists })
	})
}
querySongs = async({query}, res) => {
	if (query.year !== null) query.year = parseInt(query.year)
	Playlist.find({}, (err, lists) => {
		if (err) return res.status(400).json({ success: false, error: err })
		let songs = []
		for (const list of lists)
			for (const song of list.songs) {
				if ((query.title === undefined || song.title === query.title) &&
					(query.artist === undefined || song.artist === query.artist) &&
					(query.year === undefined || song.year === query.year) &&
					(query.youTubeId === undefined || song.youTubeId === query.youTubeId) &&
					(!songs.includes(song)))
						songs.push(song)
			}
		return res.status(200).json({ success: true, songs })
	})
}

module.exports = {
    createPlaylist,
    readAllPlaylists,
    readPlaylistPairs,
    readPlaylistById,
	updatePlaylistById,
	deletePlaylistById,
	queryPlaylists,
	querySongs
}