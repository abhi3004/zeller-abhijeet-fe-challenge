import React, { useState, useEffect } from "react";
import { useCustomers } from "./hooks/useCustomers";
import RadioButtons from "./components/RadioButton";
import { Customer } from "./hooks/useCustomers";
import ListItem from "./components/ListItem";
const USER_ROLES = ["Admin", "Manager"];

const App: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<string | null>(USER_ROLES[0]);
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedRole(event.target.value);
  }

  const { customers, loading, error } = useCustomers();
  useEffect(() => {
    setFilteredCustomers(
      customers.filter((customer) => customer.role === selectedRole?.toUpperCase())
    );
  }, [selectedRole, customers]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }


  return (
    <div>
      <h2 style={{
          fontSize: '1.5rem',
          fontWeight: 500,
          color: '#111827',
          marginBottom: '1.5rem',
          marginTop: 0,
        }}>
          User Types
        </h2>
      {USER_ROLES.map((role) => (
        <RadioButtons
          key={role}
          label={role}
          value={role}
          selectedValue={selectedRole!}
          onChange={(e) => handleChange(e)}
        />
      ))}
      <section>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: 500,
          color: '#111827',
          marginBottom: '1.5rem',
          marginTop: 0,
        }}>
          {selectedRole} Users
        </h2>
        {filteredCustomers.map((customer) => (
          <ListItem key={customer.id} customer={customer} />
        ))}
      </section>
    </div>
  );
}

export default App;
