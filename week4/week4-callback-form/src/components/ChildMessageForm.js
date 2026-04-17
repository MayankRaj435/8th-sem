import { useState } from 'react';

function ChildMessageForm({ onSendMessage }) {
  const [childInput, setChildInput] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedInput = childInput.trim();

    if (!trimmedInput) {
      onSendMessage('Child sent an empty message.');
      return;
    }

    onSendMessage(`Message from child: ${trimmedInput}`);
    setChildInput('');
  };

  return (
    <form className="child-form" onSubmit={handleSubmit}>
      <label>
        Child Component Input
        <input
          type="text"
          value={childInput}
          onChange={(event) => setChildInput(event.target.value)}
          placeholder="Type a message for parent"
        />
      </label>
      <button type="submit">Send To Parent</button>
    </form>
  );
}

export default ChildMessageForm;
