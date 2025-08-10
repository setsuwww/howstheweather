import readline from "readline";
import chalk from "chalk";
import brain from "brain.js";
import figlet from "figlet";

// Tampilkan header
console.log(
  chalk.blueBright(
    figlet.textSync("JSWeather App", { horizontalLayout: "full" })
  )
);
console.log(chalk.cyanBright("=== MACHINE LEARNING WEATHER PREDICTOR ===\n"));

// Dataset ML (tetap buat latihan neural network)
const trainingData = [
  { input: { temp: 5 }, output: { veryCold: 1 } },
  { input: { temp: 10 }, output: { cold: 1 } },
  { input: { temp: 15 }, output: { veryCool: 1 } },
  { input: { temp: 20 }, output: { cool: 1 } },
  { input: { temp: 25 }, output: { warm: 1 } },
  { input: { temp: 30 }, output: { hot: 1 } },
  { input: { temp: 35 }, output: { veryHot: 1 } }
];

// Buat dan train network
const net = new brain.NeuralNetwork({ hiddenLayers: [3] });
console.log(chalk.blue("\nPreparing..."));
net.train(trainingData, {
  iterations: 100,
});

// Fungsi klasifikasi suhu manual dengan rentang if
function getTemperatureCategory(temp) {
  if (temp >= 5 && temp <= 10) { return "veryCold"; } 
  else if (temp > 10 && temp <= 15) { 
    return "cold"; } 
  else if (temp > 15 && temp <= 20) { 
    return "veryCool"; } 
  else if (temp > 20 && temp <= 25) { 
    return "cool"; } 
  else if (temp > 25 && temp <= 30) { 
    return "warm"; } 
  else if (temp > 30 && temp <= 35) { 
    return "hot"; } 
  else if (temp > 35) { 
    return "veryHot"; } 
  else { 
    return "belowRange"; }
}

// Setup readline untuk input suhu manual
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log(chalk.yellowBright("\nInput temperature here"));
rl.question("Input temperature (°C): ", (answer) => {
  const currentTemp = parseFloat(answer);
  if (isNaN(currentTemp)) {
    console.log(chalk.red("NOT VALID TYPE : NUMBER REQUIRED"));
    rl.close();
    process.exit(1);
  }

  // Langsung pakai fungsi if untuk kategori
  const prediction = getTemperatureCategory(currentTemp);

  console.log(
    chalk.yellowBright.bold(`\nYour temperature is: ${currentTemp}°C`),
    chalk.greenBright.bold(`Predictions: ${prediction.toUpperCase()}`)
  );
  rl.close();
});
