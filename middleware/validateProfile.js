function validateProfile(req, res, next) {
  const body = req.body

  if (req.emptyBody || !body || typeof body !== 'object' || Array.isArray(body)) {
    return next({ status: 400, publicMessage: 'Request body must be a JSON object' })
  }

  if (typeof body.name !== 'string' || body.name.trim() === '') {
    return next({ status: 400, publicMessage: 'Name is required' })
  }

  if (typeof body.email !== 'string' || body.email.trim() === '') {
    return next({ status: 400, publicMessage: 'Email is required' })
  }

  if (typeof body.professionalTitle !== 'string' || body.professionalTitle.trim() === '') {
    return next({ status: 400, publicMessage: 'Professional title is required' })
  }

  if (typeof body.biography !== 'string' || body.biography.trim() === '') {
    return next({ status: 400, publicMessage: 'Biography is required' })
  }

  body.name = body.name.trim()
  body.email = body.email.trim()
  body.professionalTitle = body.professionalTitle.trim()
  body.biography = body.biography.trim()

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(body.email)) {
    return next({ status: 400, publicMessage: 'Invalid email format' })
  }

  if (body.skills !== undefined) {
    const message = 'Skills must be an array of non-empty strings'
    if (!Array.isArray(body.skills)) {
      return next({ status: 400, publicMessage: message })
    }

    for (let i = 0; i < body.skills.length; i++) {
      const skill = body.skills[i]
      if (typeof skill !== 'string' || skill.trim() === '') {
        return next({ status: 400, publicMessage: message })
      }
      body.skills[i] = skill.trim()
    }
  }

  next()
}

module.exports = validateProfile
