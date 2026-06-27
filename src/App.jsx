import { useState } from 'react';
import RoleSelect from './components/RoleSelect';
import Builder from './components/Builder';
import { seedFromRole } from './data/resumeModel';

export default function App() {
  const [resume, setResume] = useState(null);

  function handleSelectRole(role) {
    setResume(seedFromRole(role));
  }

  function handleBack() {
    setResume(null);
  }

  if (!resume) {
    return <RoleSelect onSelectRole={handleSelectRole} />;
  }

  return <Builder resume={resume} setResume={setResume} onBack={handleBack} />;
}
