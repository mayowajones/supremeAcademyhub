import { useState } from 'react';

function RequestForm() {
  const [course, setCourse] = useState('');
  const [details, setDetails] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const msg = `New tutor request:%0ACourse: ${course}%0ADetails: ${details}`;
    try {
      window.open(`https://wa.me/08103034205?text=${encodeURIComponent(msg)}`, '_blank');
      window.location.href = `mailto:olumayowayojones@gmail.com?subject=New tutor request&body=${encodeURIComponent(`Course: ${course}\nDetails: ${details}`)}`;
    } catch (err) {}

    setCourse('');
    setDetails('');
    alert('Request submitted — you will be contacted shortly.');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-secondary p-8 rounded-xl">
      <h1 className="text-3xl font-bold mb-4">Request a Tutor</h1>

      <input
        type="text"
        placeholder="Course Name"
        className="w-full p-3 mb-4 rounded bg-primary"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />
      <textarea
        placeholder="Describe your learning needs"
        className="w-full p-3 mb-4 rounded bg-primary"
        value={details}
        onChange={(e) => setDetails(e.target.value)}
      />

      <button className="form-btn px-6 py-3 rounded-lg" type="submit">
        Submit Request
      </button>
    </form>
  )
}

export default RequestForm