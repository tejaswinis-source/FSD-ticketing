import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './TicketList.css';

function TicketList() {
  const [items, setItems] = useState([]);

  // GET all tickets
  const fetchItems = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/tickets');
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching tickets:', error);
    }
  };

  // UPDATE ticket status
  const updateTicket = async (id, newStatus) => {
    try {
      const response = await axios.patch(
        `http://localhost:5000/api/tickets/${id}`,
        { status: newStatus }
      );

      console.log('Updated:', response.data);

      setItems((prevItems) =>
        prevItems.map((ticket) =>
          ticket._id === id
            ? { ...ticket, status: newStatus }
            : ticket
        )
      );
    } catch (error) {
      console.error('Error updating ticket:', error);
      alert('Failed to update ticket status');
    }
  };

  // DELETE ticket
  const deleteTicket = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/tickets/${id}`);

      setItems((prevItems) =>
        prevItems.filter((ticket) => ticket._id !== id)
      );
    } catch (error) {
      console.error('Error deleting ticket:', error);
      alert('Failed to delete ticket');
    }
  };

  useEffect(() => {
    fetchItems();

    window.addEventListener('ticketCreated', fetchItems);

    return () => {
      window.removeEventListener('ticketCreated', fetchItems);
    };
  }, []);

  return (
    <div className="ticket-list">
      <h2>Ticket List</h2>

      {items.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        items.map((ticket) => (
          <div key={ticket._id} className="ticket-card">
            <h3>{ticket.title || `Ticket #${ticket._id}`}</h3>

            <p>
              <strong>Description:</strong>{' '}
              {ticket.description || 'No description'}
            </p>

            <p>
              <strong>Status:</strong>{' '}
              <span className={`status-badge status-${ticket.status}`}>
                {ticket.status}
              </span>
            </p>

            <div className="ticket-buttons">
              <button onClick={() => updateTicket(ticket._id, 'in-progress')}>
                PROGRESS
              </button>

              <button onClick={() => updateTicket(ticket._id, 'resolved')}>
                RESOLVED
              </button>

              <button className='delete-btn'
                onClick={() => deleteTicket(ticket._id)}
                style={{ backgroundColor: 'red', color: 'white' }}
              >
                DELETE
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TicketList;