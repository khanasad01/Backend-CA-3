const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
app.post("/api/jurnals", (req, res) => {
    const jurnals = req.body;
    console.log("Received jurnals:", jurnals);
    res.status(201).send({ message: "Jurnals received successfully", data: jurnals });
});

const  jurnals =[
    {
    
        location: "New York",
        date: "2023-10-01",
        experince: "Visited the Statue of Liberty and enjoyed a boat ride.",
        photo: "statue_of_liberty.jpg"
    },
];

app.get("/api/jurnals", (req, res) => {
    res.status(200).send(jurnals);
});
const jurnals = [
    {
        location: "New York",
        date:"2023-10-01",
        tag: "travel",
        sort:"date","location"
    }
];
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
    






