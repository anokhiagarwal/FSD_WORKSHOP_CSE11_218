import express from "express";
const app = express();

const PORT= 3000;
 
app.post("/api/employees", async (req, res) => {
try{
const employee = await Employee.create(req.body);
        res.status(201).json(employee);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}); 

app.get("/api/employees",(req,res)=>{
    res.send("Welcome to employee management system");
});

app.get("/api/employees/:id",(req,res)=>{
    const id = req.params.id;
    res.send(`Employee with id ${id} is fetched successfully`);
});


app.put("/api/employees/:id", async (req, res) => {
    try {
        const employee = await Employee.findOneAndUpdate(
            { Empid: req.params.id },
            req.body,
            { new: true }
        );
        res.status(200).json(employee);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
