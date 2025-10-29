import { useState } from 'react'
import Tft from './images/TFT.png'
import Yunara from './images/yunara.png'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    console.log("Email:", email)
    console.log("Senha:", senha)
  }

  return (
    <section className='login'>
      <div className="login__left"></div>
      <div className="login__right">
        <div className='imagemPersonagem'>
          <img className='TFTlogo' src={Tft} alt="logotft" />
          <img className='ChibiYunara' src={Yunara} alt="yunaraChibi" />
        </div>
      </div>

      <div className="login__overlay">
        <div className="login__formContainer">
          <h1 className='Title'>Login</h1>
          <p className='subTitle'>Enter your account details</p>

          <form onSubmit={handleLogin} className='login__form'>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Digite seu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor="senha">Senha:</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Digite sua senha!"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
            />

            <a href="#" className='login__forgot'>Forgot Password</a>
            <button type='submit' className='login__button'>Login</button>
          </form>

          <div className="login_singUp">
            <p>Don't have an account?</p>
            <button className='loginsingUpButton'>Sign Up</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default App
