
import {useState, useEffect} from 'react'

import './styles.css'
import List from './List'
import Form from './Form'

function Contacts() {
  const [contacts, setContacts]=useState([
    {
    fullname: 'melo',
    phone_number: '75',
  },
  {
    fullname: 'elio',
    phone_number: '6',
  },
  {
    fullname: 'delo',
    phone_number: '3276',
  }
  ]);
  

useEffect(()=>{

}, [contacts])

  return (
    <div id='container'>
      <h1>Contacts</h1>
      <List contacts={contacts}/>
      <Form addContact={setContacts} contacts={contacts}/>
      </div>
  )
}

export default Contacts