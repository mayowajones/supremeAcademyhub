import { useState } from 'react';

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(email, password)
  }

  return (
    <form
      onSubit={handleSubmit}
      className="bg-secondary p-8 rounded-xl w-full max-w-md"
    >
      <h1 className="text-3xl font-bold mb-6">Login</h1> 
    
      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 mb-4 rounded bg-primary"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 mb-4 rounded bg-primary"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="w-full form-btn p-3 rounded-lg">
        Login
      </button>
    </form> 
  )
}

export default LoginForm