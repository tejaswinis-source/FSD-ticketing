import React from 'react';
import TicketForm from './Components/TicketForm';
import TicketList from './Components/TicketList';

function App()
{
  return(
    <div className="App">
      <h1>Ticket managment System</h1>
      <TicketForm />
      <TicketList/>
    </div>

  );
  }
  export default App;      
