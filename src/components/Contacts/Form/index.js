import React, { useState, useEffect } from 'react'

const initialFormValues = { fullname: "", phone_number: "" };

function Form({ addContact, contacts }) {
  const [form, setForm] = useState(initialFormValues);


  useEffect(()=>{
    setForm(initialFormValues);
  },[contacts])

  const onChangeInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const onSubmit = (e) => {
  e.preventDefault();

  if (form.fullname === "" || form.phone_number === "") {
    return false;
  }

  const newContacts = [...contacts, form];
  addContact(newContacts);

  

  console.log(newContacts); // ✅ burası: tüm kontak listesini gösterir

  setForm({ fullname: "", phone_number: "" }); // formu sıfırla
};

  return (
    <form onSubmit={onSubmit}>
      <div>
        <input
          name="fullname"
          placeholder="Full Name"
          onChange={onChangeInput}
          value={form.fullname}
        />
      </div>
      <div>
        <input
          name="phone_number"
          placeholder="Phone Number"
          onChange={onChangeInput}
          value={form.phone_number}
        />
      </div>
      <div className='btn'>
        <button>Add</button>
      </div>
    </form>
  );
}

export default Form;
