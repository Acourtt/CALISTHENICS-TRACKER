import './style.css'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { setupCounter } from './counter.js'

document.querySelector('#app').innerHTML = `
  <section>
    <h1>CALISTHENICS TRACKER</h1>

    <form id="myFrom">
    <label for="bodyWeight">Peso corporal:</label>
    <input type="number" id="bodyWeight" name="bodyWeight" required>
    <br>
    <label for="exercise">Ejercicio:</label>
    <select id="exercise" name="exercise" required>
      <option value="">Selecciona un ejercicio</option>
      <option value="pull_ups">Pull-ups</option>
      <option value="push_ups">Push-ups</option>
      <option value="dips">Dips</option>
      <option value="squats">Squats</option>
    </select>
    <br>
    <label for="sets">Series:</label>
    <input type="number" id="sets" name="sets" required>
    <br>
    <label for="repetitions">Repeticiones:</label>
    <input type="number" id="repetitions" name="repetitions" required>
    <br>
    <button type="submit">Calcular</button>
    </form>

    <section>
    
    </section>
  </section>
`


//setupCounter(document.querySelector('#counter'))
