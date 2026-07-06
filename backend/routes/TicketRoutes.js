const express = require('express');
const router = express.Router();
const Ticket = require('../model/Ticket');


router.post('/', async (req, res) => {
    try {
        const newTicket = new Ticket({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            createdBy: req.body.createdBy  
        });
        const savedTicket = await newTicket.save();
        res.status(201).json(savedTicket);
    } catch (err) {
        res.status(400).json({ message: "Failed to save the data" });
    }
});

router.get('/', async (req, res) => {
    try {
        const Tickets = await Ticket.find();
        res.json(Tickets);
    } catch (err) {
       
        res.status(500).json({ message: "Failed to fetch the data", error: err.message });
    }
});

router.patch('/:id', async (req, res) => { 
  try {
    
    const updatedinfo = await Ticket.findByIdAndUpdate(
        req.params.id, 
        req.body, 
        { new: true }
    );
    res.json(updatedinfo); 
  } catch (error) {
    res.status(400).json({ message: error.message || error });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedTicket = await Ticket.findByIdAndDelete(req.params.id);

    if (!deletedTicket) {
      return res.status(404).json({ message: "Ticket not found" });
    }

    res.json({ message: "Ticket deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message || error });
  }
});

module.exports = router;