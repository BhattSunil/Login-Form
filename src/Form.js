import React from 'react';
import './style.css'; // Import CSS

export default function Form() {
  return (
    <div>
      <div className="container">
        <h1>Form in React</h1>
        <form>
            <label htmlFor="fname">First Name*</label>
            <input type="text" placeholder='Enter Your First Name' name='fname' />

            <label htmlFor="lname">Last Name</label>
            <input type="text" placeholder='Enter Your Last Name' name='lname' />

            <label htmlFor="contact">Contact Number</label>
            <input type="tel" placeholder='Enter Mobile Number' name='contact' />

            <label htmlFor="mail">Email Id</label>
            <input type="email" placeholder='Enter Email' name='mail' />

            <label htmlFor="gender">Gender</label>
            <select name="gender">
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>

            <label htmlFor="resume">Resume</label>
            <input type="file" name='resume' />

            <label htmlFor="about">About</label>
            <textarea name="about" placeholder='Enter Description'></textarea>

            <button type="reset">Reset</button>
            <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}
