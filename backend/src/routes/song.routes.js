const express = require('express')
const multer = require('multer');    // it is used when data is present in "form-data" form not in row form because in raw form "app.use(express.json())" works sufficiently.
const uploadFile = require('../service/storage.service');
const router = express.Router()
const songModel = require("../models/song.model")

const upload = multer({storage:multer.memoryStorage()});

/* we have to send these 3 to the database through api (POST /songs) but it includes a file so we cant send this in raw format, here we have to use "form-data"
title
artist
audioFile 
*/
router.post('/songs',upload.single("audio"),async (req,res)=>{
    console.log(req.body);
    console.log(req.file);
    const fileData = await uploadFile(req.file)

    const song = await songModel.create({
        title:req.body.title,
        artist:req.body.artist,
        audio:fileData.url,
        mood:req.body.mood 
    })

    res.status(201).json({
        Message: 'song created successfully',
        song: song
    })
    
})

router.get('/songs',async(req,res)=>{
    const {mood} =req.query;

    const songs = await songModel.find({
        mood:mood
    })

    res.status(200).json({
        Message: "song fetched success",
        songs
    })
})

module.exports = router