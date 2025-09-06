// 1. Create an array of objects and update its second index (2)
const arrayOfObjects = [
  { id: 1, name: 'Object 1' },
  { id: 2, name: 'Object 2' },
  { id: 3, name: 'Object 3' }
];

arrayOfObjects[2] = { id: 4, name: 'Updated Object 3' };

// 2. Create an object, update its 2 property values
let myObject = {
  property1: 'Value 1',
  property2: 'Value 2',
  property3: 'Value 3'
};

myObject.property1 = 'Updated Value 1';
myObject.property2 = 'Updated Value 2';

// 3. Practice all data types for state variable in React
import React, { useState } from 'react';
import { Button } from '@mui/material'; // MaterialUI
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS

const MyComponent = () => {
  const [state, setState] = useState({
      stringValue: 'Hello World',
      numberValue: 42,
      booleanValue: true,
      arrayValue: [1, 2, 3],
      objectValue: { key: 'value' },
      nullValue: null,
      undefinedValue: undefined
  });

  return (
      <div className="container">
          <h1>{state.stringValue}</h1>
          <Button variant="contained" onClick={() => setState({ ...state, booleanValue: !state.booleanValue })}>
              Toggle Boolean
          </Button>
      </div>
  );
};

export default MyComponent;
