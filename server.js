const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const loginFile = path.join(__dirname, "pages", "login.txt");

app.use(express.static(__dirname));
app.use(express.json());

// Redirect root URL to main page
app.get("/", (req, res) => {
  res.redirect("/pet_website.html");
});

app.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) return res.send("Missing credentials.");

  // Check if user exists
  if (!fs.existsSync(loginFile)) fs.writeFileSync(loginFile, "");

  const lines = fs.readFileSync(loginFile, "utf-8").split("\n");
  const exists = lines.some(line => line.split(":")[0] === username);

  if (exists) return res.send("Username is already taken. Please choose another.");

  // Save new account
  fs.appendFileSync(loginFile, `${username}:${password}\n`);
  res.send("Account successfully created! You can now log in.");
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.send("Missing credentials.");
  
    if (!fs.existsSync(loginFile)) return res.send("Login file not found.");
  
    const lines = fs.readFileSync(loginFile, "utf-8").split("\n");
    const valid = lines.some(line => line.trim() === `${username}:${password}`);
  
    if (valid) {
      res.send("Login successful");
    } else {
      res.send("Invalid username or password.");
    }
});

app.post("/logout", (req, res) => {
  res.json({ success: true, message: "You have been successfully logged out." });
});

// Get all pets endpoint
app.get("/pets", (req, res) => {
  const petsFile = path.join(__dirname, "pages", "pets.txt");
  
  try {
    if (!fs.existsSync(petsFile)) {
      return res.json([]);
    }
    
    const petEntries = fs.readFileSync(petsFile, "utf-8")
      .split("\n")
      .filter(line => line.trim() !== "");
    
    const pets = petEntries.map(line => {
      const [id, username, animalType, breed, age, gender, getsAlongWith, comments, ownerName, ownerEmail] = line.split(":");
      return {
        id,
        username,
        animalType,
        breed,
        age: parseFloat(age),
        gender,
        getsAlongWith,
        comments,
        ownerName,
        ownerEmail
      };
    });
    
    res.json(pets);
  } catch (err) {
    console.error("Error reading pets:", err);
    res.status(500).json({ error: "Failed to read pets" });
  }
});

app.post("/submit-pet", (req, res) => {
    const { username, animalType, breed, age, gender, ownerName, ownerEmail, getsAlongWith, comments } = req.body;

    if (!username || !animalType || !breed || !age || !gender || !ownerName || !ownerEmail) {
        console.error("❌ Missing required fields.");
        return res.send("Please fill in all required fields.");
    }

    const petsFile = path.join(__dirname, "pages", "pets.txt");

    try {
        // ✅ Ensure the file exists
        if (!fs.existsSync(petsFile)) {
            fs.writeFileSync(petsFile, "", "utf-8");
            console.log("📄 Created new pets.txt file.");
        }

        // ✅ Determine new ID
        const petEntries = fs.readFileSync(petsFile, "utf-8")
            .split("\n")
            .filter(line => line.trim() !== "");
        let newId = 0;
        for (const line of petEntries) {
            const id = parseInt(line.split(":")[0]);
            if (!isNaN(id) && id >= newId) newId = id + 1;
        }

        // ✅ Construct and write new entry
        const newPetEntry = `${newId}:${username}:${animalType}:${breed}:${age}:${gender}:${getsAlongWith}:${comments}:${ownerName}:${ownerEmail}\n`;
        fs.appendFileSync(petsFile, newPetEntry, "utf-8");
        console.log("✅ Pet entry written:", newPetEntry);

        res.send("Pet successfully added for adoption.");
    } catch (err) {
        console.error("❌ Failed to write to pets.txt:", err);
        res.status(500).send("Server error. Could not save pet.");
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));