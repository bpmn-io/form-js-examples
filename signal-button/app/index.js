import { Form } from '@bpmn-io/form-js';

import '@bpmn-io/form-js/dist/assets/form-js.css';
import './style.css';

import schema from './form.json';

const tickets = [
  {
    subject: 'PDF export fails for large invoices',
    description: 'Invoices with more than 50 line items fail to export. Smaller invoices still work.'
  },
  {
    subject: 'Password reset email never arrives',
    description: 'I tried resetting my password three times. No email arrived, even in my spam folder.'
  }
];

const container = document.querySelector('#form');
const nextTicket = document.querySelector('#next-ticket');
const status = document.querySelector('#status');
const form = new Form({ container });

let ticketIndex = 0;

function readRoster() {
  return Object.fromEntries([ 'l2', 'l3' ].map(team => {
    const available = document.querySelectorAll(`#${team} input:checked`);
    const options = Array.from(available, ({ value }) => ({ label: value, value }));

    return [ team, options ];
  }));
}

function showError(message, error) {
  status.textContent = message;
  console.error(message, error);
}

async function updateRoster(data) {
  try {
    const roster = readRoster();
    const { team, assignee } = data;
    const stillAvailable = roster[team]?.some(option => option.value === assignee);

    await form.importSchema(schema, { ...data, roster, assignee: stillAvailable ? assignee : null });
    status.textContent = 'Team roster updated.';
  } catch (error) {
    showError('Could not update the team roster.', error);
  }
}

form.on('signal', ({ name, data }) => {
  if (name === 'update-roster') {
    updateRoster(data);
  }
});

form.on('submit', ({ errors }) => {
  if (Object.keys(errors).length) {
    return;
  }

  container.hidden = true;
  nextTicket.hidden = false;
  status.textContent = 'Ticket submitted.';
  nextTicket.focus();
});

async function loadTicket(index) {
  try {
    await form.importSchema(schema, tickets[index]);
    ticketIndex = index;
    container.hidden = false;
    nextTicket.hidden = true;
    status.textContent = '';
  } catch (error) {
    showError('Could not open the ticket.', error);
  }
}

nextTicket.addEventListener('click', () => loadTicket((ticketIndex + 1) % tickets.length));

loadTicket(ticketIndex);
