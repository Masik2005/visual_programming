import React from 'react';
import './Card.css';

const Card = ({ id, fullName, name, address, email }) => {
  return (
    <div className="card">
      <p><strong>id:</strong> {id}</p>
      <p><strong>Full Name:</strong> {fullName}</p>
      <p><strong>Name:</strong></p>
      <div className="indented-block">
      <p><strong>First Name:</strong> {name.firstName}</p>
      <p><strong>Last Name:</strong> {name.lastName}</p>
      </div>
      <p><strong>Address:</strong></p>
      <div className="indented-block">
        <p>Line: {address.line1}</p>
        <p>Town: {address.town}</p>
        <p>County: {address.county}</p>
        <p>Country: {address.country}</p>
      </div>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
};

export default Card;