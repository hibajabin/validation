import React, { useState } from 'react'

const Validation = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    country: '',
    phone: '',
    gender: '',
    language: [],
    password: '',
    confirmpassword: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
  const { name, value, type, checked } = e.target

  if (type === 'checkbox') {
    setForm((prev) => ({
      ...prev,
      language: checked
        ? [...prev.language, value]
        : prev.language.filter((l) => l !== value)
    }))
  } else {
    setForm({ ...form, [name]: value })

    // 🔴 Password onchange validation
    if (name === 'password') {
      if (!value) {
        setErrors((prev) => ({
          ...prev,
          password: 'Enter the password'
        }))
      } else {
        setErrors((prev) => ({
          ...prev,
          password: ''
        }))
      }
    }
  }
}


  const validate = () => {
    let err = {}

    if (!form.name.trim()) err.name = 'Name is required'

    if (!form.email) {
      err.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      err.email = 'Invalid email'
    }

    if (!form.country) err.country = 'Country is required'

    if (!form.phone) {
      err.phone = 'Phone is required'
    } else if (!/^\d{10}$/.test(form.phone)) {
      err.phone = 'Phone must be 10 digits'
    }

    if (!form.gender) err.gender = 'Select gender'

    if (form.language.length === 0) err.language = 'Select at least one language'

    if (!form.password) err.password = 'Password is required'

    if (form.password !== form.confirmpassword)
      err.confirmpassword = 'Passwords do not match'

    setErrors(err)
    return Object.keys(err).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      alert('Form submitted successfully')
      console.log(form)
    }
  }

  const handlePasswordFocus = () => {
  setErrors((prev) => ({
    ...prev,
    password: 'Password must be at least 8 characters'
  }))
}

const handleBlur = (e) => {
  const { name, value } = e.target
  let err = {}

  if (name === 'name' && !value.trim()) {
    err.name = 'Name is required'
  }

  if (name === 'email') {
    if (!value) err.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      err.email = 'Invalid email'
  }

  if (name === 'country' && !value) {
    err.country = 'Country is required'
  }

  if (name === 'phone') {
    if (!value) err.phone = 'Phone is required'
    else if (!/^\d{10}$/.test(value))
      err.phone = 'Phone must be 10 digits'
  }

  if (name === 'gender' && !form.gender) {
    err.gender = 'Select gender'
  }

  if (name === 'password') {
    if (!value) err.password = 'Password is required'
    else if (value.length < 8)
      err.password = 'Password must be at least 8 characters'
  }

  if (name === 'confirmpassword') {
    if (value !== form.password)
      err.confirmpassword = 'Passwords do not match'
  }

  setErrors((prev) => ({ ...prev, ...err }))
}


  return (
    <>
      <div className='bg'>
        <img src="src\\assets\\bg image.png" alt="" />
        <div className='form'>
          <div className='heading'>
            <h1>Registration Form</h1>
          </div>
          <div className='formbody'>
            <div className='content'>
              <form onSubmit={handleSubmit}>
                <input type="text" className='box' name='name' placeholder='Name' onChange={handleChange} onBlur={handleBlur} />
                <span><p>{errors.name}</p></span>

                <input type="text" className='box' name='email' placeholder='Email address' onChange={handleChange} onBlur={handleBlur} />
                <span><p>{errors.email}</p></span>

                <input type="text" className='box' name='country' placeholder='Country' onChange={handleChange} onBlur={handleBlur}/>
                <span><p>{errors.country}</p></span>

                <input type="number" className='box' name='phone' placeholder='Phone' onChange={handleChange} onBlur={handleBlur}/>
                <span><p>{errors.phone}</p></span>
                <br />

                <input type="radio" name='gender' value='male' onChange={handleChange} onBlur={handleBlur}/> Male
                <input type="radio" name='gender' value='female' className='female' onChange={handleChange} /> Female
                <span><p>{errors.gender}</p></span>
                <br />

                <input type="checkbox" value='malayalam' onChange={handleChange} onBlur={handleBlur}/> Malayalam
                <input type="checkbox" value='English' className='check' onChange={handleChange} onBlur={handleBlur}/> English
                <input type="checkbox" value='Hindi' className='check' onChange={handleChange} onBlur={handleBlur} /> Hindi
                <span><p>{errors.language}</p></span>

                <input type="password" className='box' name='password' placeholder='Password'  onFocus={handlePasswordFocus} onChange={handleChange} onBlur={handleBlur}/>
                <span><p>{errors.password}</p></span>

                <input type="password" className='box' name='confirmpassword' placeholder='Confirm password' onChange={handleChange} onBlur={handleBlur}/>
                <span><p>{errors.confirmpassword}</p></span>

                <div className='bottom'>
                  <button type='submit'>Submit</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Validation
