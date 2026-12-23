const model = require('../models/profileModel')

function getProfiles(req, res) {
  const profiles = model.getAll()
  res.json(profiles)
}

function getProfile(req, res, next) {
  const id = Number(req.params.id)
  const profile = model.findById(id)

  if (!profile) {
    return next({ status: 404, publicMessage: 'Profile not found' })
  }

  res.json(profile)
}

function createProfile(req, res) {
  const profile = model.create(req.body)
  res.status(201).json(profile)
}

function updateProfile(req, res, next) {
  const id = Number(req.params.id)
  const profile = model.update(id, req.body)

  if (!profile) {
    return next({ status: 404, publicMessage: 'Profile not found' })
  }

  res.json(profile)
}

function deleteProfile(req, res, next) {
  const id = Number(req.params.id)
  const deleted = model.remove(id)

  if (!deleted) {
    return next({ status: 404, publicMessage: 'Profile not found' })
  }

  res.json({ message: 'Profile deleted' })
}

module.exports = { getProfiles, getProfile, createProfile, updateProfile, deleteProfile }
