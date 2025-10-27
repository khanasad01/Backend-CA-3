const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
app.post("/api/jurnals", (req, res) => {
    const jurnals = req.body;
    console.log("Received jurnals:", jurnals);
    res.status(201).send({ message: "Jurnals received successfully", data: jurnals });
});

app.get("/api/jurnals", (req, res) => {
    const sampleJurnals = [
        { id: 1, title: "First Jurnal", content: "This is the content of the first jurnal." },
        { id: 2, title: "Second Jurnal", content: "This is the content of the second jurnal." }
    ];
    res.status(200).send(sampleJurnals);
});
app.put("/api/jurnals/:id", (req, res) => {
    const jurnalId = req.params.id;
    const updatedJurnal = req.body;
    console.log(`Updating jurnal with id ${jurnalId}:`, updatedJurnal);
    res.status(200).send({ message: `Jurnal with id ${jurnalId} updated successfully`, data: updatedJurnal });
});   

app.get('/', (req, res) => {
    res.send('Welcome to the Jurnal API');
})

app.delete("/api/jurnals/:id",(req,res) => {
    const jurnalId= req.params.id;
console.log(`deleting jurnal with id ${jurnalId}`);
res.status (200).send({message: `jurnal with id ${jurnalId} deleted successfully`});

});

app.listen(port, () => {
    console.log(`server is running on https://localhost:${port}`)
});

