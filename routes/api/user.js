const express = require('express');
const multer = require('multer');
const { randomUUID: uuidv4 } = require('node:crypto');
let path = require('path');
const router = express.Router();
const Signup = require('../../models/Signup');

router.post('/', (req, res) => {
  const { useremail, userpassword } = req.body;
  Signup.findOne({ useremail })
    .then(user => {
      if (!user) {
        res.status(404).json({error:"User not found"});
      }
      else {
        if (userpassword === user.userpassword) {
          const sessUser = { userid: user.id,username: user.username, useremail: user.useremail,photo:user.photo };

          res.status(200).json(sessUser);
        }
        else {
          res.status(400).json({error:"Incorrect Password"});
        }
      }
    })
    .catch(err => res.status(400).json({error:"No record found"}));
});

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'client/public/images');
    },
    filename: function(req, file, cb) {   
        cb(null, uuidv4() + '-' + Date.now() + path.extname(file.originalname));
    }
});

const allowedImages = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp' };
let upload = multer({
 storage,
 limits: { fileSize: 5 * 1024 * 1024, files: 1 },
 fileFilter(req, file, cb) {
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedImages[ext] !== file.mimetype) return cb(Object.assign(new Error('Unsupported image upload'), { status: 400 }));
  cb(null, true);
 }
});

router.route('/create').post(upload.single('photo'), (req, res) => {

        const username = req.body.username;
        const useremail = req.body.useremail;
        const userpassword =req.body.userpassword
        const photo = req.file.filename;
    
        const profileData = {
            username,
            useremail,
            userpassword,
            photo
        }
    
        const profile = new Signup(profileData);
    
        profile.save()
           .then(() => res.json('Your account created successfully'))
           .catch(err => res.status(400).json('Error: ' + err));
});
module.exports = router;
