// ===== Animal Cards =====
const animals = [
  { name: "Rat", image: "rats.jpg", description: "Rats are intelligent and social creatures that make great pets when cared for properly." },
  { name: "Mouse", image: "mice.jpg", description: "Mice are small, curious, and playful animals, perfect for those new to small pets." },
  { name: "Guinea Pig", image: "guinea-pigs.jpg", description: "Guinea pigs are friendly and vocal pets, known for their cute squeaks and gentle nature." },
  { name: "Hamster", image: "hamster.jpg", description: "Hamsters are active nocturnal animals that enjoy running on wheels and exploring tunnels." },
  { name: "Ferret", image: "ferrets.jpg", description: "Ferrets are playful, mischievous pets that require attention and love to interact with humans." },
  { name: "Chinchilla", image: "chinchilla.jpg", description: "Chinchillas are soft, delicate rodents that need dust baths and a calm environment." },
  { name: "Bird", image: "birds.jpg", description: "Birds come in many varieties, and they are social, intelligent, and can form strong bonds with humans." }
];

const container = document.getElementById("animalContainer");

animals.forEach(animal => {
  const card = document.createElement("div");
  card.classList.add("animal-card");

  card.innerHTML = `
    <img src="${animal.image}" alt="${animal.name}">
    <div class="animal-info">
      <h2>${animal.name}</h2>
      <p>${animal.description}</p>
    </div>
  `;

  container.appendChild(card);
});

// ===== Auto Bot Functionality =====
const botSpeech = document.getElementById("botSpeech");

// Animal facts
const facts = [
  "Did you know? Guinea pigs communicate with squeaks and whistles!",
  "Fun fact: Hamsters have pouches in their cheeks to store food.",
  "Rats are very social and can recognize their names!",
  "Ferrets sleep 18 hours a day, but are super playful when awake!",
  "Chinchillas have the softest fur of any land mammal.",
  "Birds can mimic sounds and even learn to talk!",
  "Mice are very curious and love exploring tunnels."
];

// Genuine compliments specifically for Danielle
const complimentsDanielle = [
  "Danielle, you have a wonderful love for animals!",
  "Danielle, your care for pets is amazing!",
  "Danielle, you bring joy to everyone you meet!",
  "Danielle, your curiosity about animals is inspiring!",
  "Danielle, you are such an amazing person!"
];

// ===== Alternate Compliments and Facts =====
let showFact = true; // Start with fact
function speakLine() {
  if (showFact) {
    // Pick a random fact
    const fact = facts[Math.floor(Math.random() * facts.length)];
    botSpeech.textContent = fact;
  } else {
    // Pick a random compliment
    const compliment = complimentsDanielle[Math.floor(Math.random() * complimentsDanielle.length)];
    botSpeech.textContent = compliment;
  }
  showFact = !showFact; // Alternate next time
}

// Start the bot
speakLine(); // Initial line
setInterval(speakLine, 10000); // Every 10 seconds
