import React, { useState } from "react";
import axios from "axios";
import "./TicketForm.css";

function TicketForm() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "",
    createdBy: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/tickets", form);

      alert("Ticket created successfully!");

      setForm({
        title: "",
        description: "",
        priority: "",
        createdBy: "",
      });

      // notify TicketList to refresh
      window.dispatchEvent(new Event("ticketCreated"));
    } catch (error) {
      console.error("Create ticket error:", error);
      alert("Error creating ticket. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ticket">
      <h2>Create Ticket</h2>

      <form onSubmit={handleSubmit}>
        {/* Title */}
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter ticket title"
            required
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the issue"
            required
          />
        </div>

        {/* Priority */}
        <div className="form-group">
          <label>Priority</label>
          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
            required
          >
            <option value="">Select Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        {/* Created By */}
        <div className="form-group">
          <label>Created By</label>
          <input
            type="text"
            name="createdBy"
            value={form.createdBy}
            onChange={handleChange}
            placeholder="Your name"
            required
          />
        </div>

        {/* Submit */}
        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Creating..." : "Create Ticket"}
        </button>
      </form>
    </div>
  );
}

export default TicketForm;
