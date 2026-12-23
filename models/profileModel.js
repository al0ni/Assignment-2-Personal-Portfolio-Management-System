const profiles = []
let nextId = 1

function getAll() {
  return profiles
}

function findById(id) {
  for (const profile of profiles) {
    if (profile.id === id) {
      return profile
    }
  }
  return null
}

function create(data) {
  const profile = {
    id: nextId,
    name: data.name,
    email: data.email,
    professionalTitle: data.professionalTitle,
    biography: data.biography,
    skills: data.skills || []
  }

  profiles.push(profile)
  nextId++
  return profile
}

function update(id, data) {
  const profile = findById(id)
  if (!profile) {
    return null
  }

  profile.name = data.name
  profile.email = data.email
  profile.professionalTitle = data.professionalTitle
  profile.biography = data.biography

  if (data.skills !== undefined) {
    profile.skills = data.skills
  }

  return profile
}

function remove(id) {
  for (let i = 0; i < profiles.length; i++) {
    if (profiles[i].id === id) {
      profiles.splice(i, 1)
      return true
    }
  }
  return false
}

module.exports = { getAll, findById, create, update, remove }
