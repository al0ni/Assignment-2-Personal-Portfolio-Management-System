const express = require('express')
const controller = require('../controllers/profileController')
const validateProfile = require('../middleware/validateProfile')

const router = express.Router()

router.get('/', controller.getProfiles)
router.get('/:id', controller.getProfile)
router.post('/', validateProfile, controller.createProfile)
router.put('/:id', validateProfile, controller.updateProfile)
router.delete('/:id', controller.deleteProfile)

module.exports = router
