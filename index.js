const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4242;

const personages = [
	{
		firstname: "harry potter",
		age: 10,
	},
	{
		firstname: "ron weasley",
		age: 11,
	},
];
const animaux = [
	{
		firstname: "poulet",
		age: 10,
	},
	{
		firstname: "chat",
		age: 11,
	},
];

app.use(cors("*"));

app.get("/", (req, res) => {
	res.json("je suis sur la route backend /");
});

app.get("/characters", (req, res) => {
	res.json(personages);
});
app.get("/animaux", (req, res) => {
	res.json(animaux);
});

app.listen(PORT, () => {
	console.log(`http://localhost:${PORT}`);
});
