import "./style.css";

const state = {
  peso: 0,
  ejercicios: [],
};

const factores = {
  "pull-up": 0.85,
  "push-up": 0.65,
  dips: 0.9,
  squats: 0.6,
};

const type = {
  "pull-up": "Pull",
  "push-up": "Push",
  dips: "Push",
  squats: "Legs",
};

const form = document.querySelector("#myForm");
const exerciseContainer = document.querySelector("#exerciseContainer");
const bodyWeightInput = document.querySelector("#bodyWeight");
const exerciseInput = document.querySelector("#exerciseInput");
const setsInput = document.querySelector("#sets");
const repetitionsInput = document.querySelector("#repetitions");
const pushCount = document.querySelector("#pushCount");
const pullCount = document.querySelector("#pullCount");
const legsCount = document.querySelector("#legsCount");
const totalVolume = document.querySelector("#totalVolume");


const crearTarjeta = (ejercicio) => {
  const card = document.createElement("div");
  card.classList.add("tarjeta-ejercicio");

  card.textContent = `Ejercicio: ${ejercicio.ejercicio},
  Sets: ${ejercicio.sets},
  Repeticiones: ${ejercicio.repetitions},
  Factor: ${ejercicio.factor},
  Volumen: ${ejercicio.volumen}`;

    const categoria = ejercicio.tipo;

  switch (categoria) {
    case "Push":
      card.classList.add("borde-push");
      break;

    case "Pull":
      card.classList.add("borde-pull");
      break;

    case "Legs":
      card.classList.add("borde-legs");
      break;
  }
  
  return card;
};

const renderEjercicios = () => {
  exerciseContainer.innerHTML = "";

  const tarjetas = state.ejercicios.map((ejercicio) => {
    const tarjeta = crearTarjeta(ejercicio);

    return tarjeta;
  });

  tarjetas.forEach((tarjeta) => {
    exerciseContainer.appendChild(tarjeta);
  });
};

const crearEjercicio = (exercise, sets, repetitions, factor, volumen) => {
  return {
    ejercicio: exercise,
    sets: sets,
    repetitions: repetitions,
    factor: factor,
    volumen: volumen,
    tipo: type[exercise],
  };
};

const calcularVolumenTotal = (ejercicios) => {
  return ejercicios.reduce(
    (total, ejercicio) => total + ejercicio.volumen,
    0,
  );
};

const calcularDistribucion = (ejercicios) => {
  return ejercicios.reduce(
    (acumulador, ejercicioActual) => {
      const tipo = ejercicioActual.tipo;

      if (tipo) {
        acumulador[tipo] += 1;
      }

      return acumulador;
    },
    { Push: 0, Pull: 0, Legs: 0 },
  );
};

const validarCampos = (exercise, sets, repetitions, bodyWeight) => {
  if (!exercise || !sets || !repetitions || !bodyWeight) {
    return false;
  }

  return true;
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const bodyWeight = Number(bodyWeightInput.value);
  const exercise = exerciseInput.value;
  const sets = Number(setsInput.value);
  const repetitions = Number(repetitionsInput.value);

  if (!validarCampos(exercise, sets, repetitions, bodyWeight)) {
    alert("Por favor, complete todos los campos.");
    return;
  }

  const factor = factores[exercise];
  

  const volumen = sets * repetitions * (bodyWeight * factor);

  state.peso = bodyWeight;

  state.ejercicios.push(
    crearEjercicio(exercise, sets, repetitions, factor, volumen),
  );

  const distribucion = calcularDistribucion(state.ejercicios);
  const { Push, Pull, Legs } = distribucion;

  pushCount.textContent = `Push: ${Push}`;
  pullCount.textContent = `Pull: ${Pull}`;
  legsCount.textContent = `Legs: ${Legs}`;

  const volumenTotal = calcularVolumenTotal(state.ejercicios);


  totalVolume.textContent = volumenTotal;

  renderEjercicios();
});



