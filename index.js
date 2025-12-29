import express from "express";//import express
const app = express();

const port = 4000;
//Frontent Side data take
app.use(express.json());

app.get('/', (req,res) => {
    res.send("Wellcome to our tech World Brooooo....");
})

let collectName = [];
let nextId = 1;
//store one by one the taken input 
app.post("/name", (req, res) => {
    const { name, roll } = req.body;
    const takenName = { id: nextId++, name, roll };
    collectName.push(takenName);
    res.status(201).send(takenName);
});
//store all the input
app.get("/name", (req, res) => {
    res.status(200).send(collectName);
})
//find by id
app.get("/name/:id", (req, res) => {
    const positionName = collectName.find(t => t.id === parseInt(req.params.id))
    if (!positionName) {
        res.status(404).send('Tea is not found')
    }
    res.status(200).send(positionName)
})
//update data
app.put("/name/:id", (req, res) => {
    const positionName = collectName.find(
        (t) => t.id === parseInt(req.params.id)
    );
    if (!positionName) {
        res.status(404).send("Tea not found");
    }
    const { name, roll} = req.body
    positionName.name = name;
    positionName.roll = roll;
    res.status(200).send(positionName);
})
//delete data
app.delete("/name/:id", (req, res) => {
    const index = collectName.find(
      (t) => t.id === parseInt(req.params.id)
    );
    if (!index === -1) {
        return res.status(404).send("Tea not found")
    }
    collectName.splice(index, 1)
        return res.status(204).send("Deleted");
})

app.listen(port, () => {
    console.log(`Server is running in: http://localhost:${port}`);
    
})