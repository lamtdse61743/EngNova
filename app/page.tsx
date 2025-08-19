"use client"
import { useState } from 'react';
export default function HomePage() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-blue-900 mb-4">Welcome to EngNova</h1>
      <p className="text-lg text-gray-700">Your IELTS preparation starts here!</p>

      <div className="mt-8 grid grid-cols-2 gap-6 max-w-md">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow" 
        onClick={(_)=> selectedSkill === 'Reading' ? setSelectedSkill(null):setSelectedSkill('Reading')}>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">📖 Reading</h2>
          <p className="text-gray-600">Practice comprehension skills</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        onClick={(_)=> selectedSkill ==='Writing'? setSelectedSkill(null): setSelectedSkill('Writing')}>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">✏️ Writing</h2>
          <p className="text-gray-600">Improve your essays</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        onClick={(_)=> selectedSkill==='Listening' ? setSelectedSkill(null): setSelectedSkill('Listening')}>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">👂 Listening</h2>
          <p className="text-gray-600">Train your ear</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        onClick={(_)=> selectedSkill==='Speaking' ? setSelectedSkill(null): setSelectedSkill('Speaking')}>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">🗣️ Speaking</h2>
          <p className="text-gray-600">Practice conversations</p>
        </div>
      </div>
      {
        selectedSkill && (
          <div className="mt-6 p-6 bg-white rounded-lg shadow-lg max-w-md">
            <div className="text-center">
              <p className="text-gray-800 font-semibold mb-4">
                Ready to practice {selectedSkill}?
              </p>  
              <button onClick={() => {
                //navigation
                alert(`Let's practice ${selectedSkill}!`);
                if(selectedSkill === 'Reading'){
                  window.location.href = '/reading';
                } else if(selectedSkill === 'Speaking'){
                  window.location.href = '/speaking';
                } else if(selectedSkill === 'Writing'){
                  window.location.href = '/writing';
                } else if(selectedSkill==='Listening'){
                  window.location.href = '/listening';
                }
              }}
              className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors text-lg">
                Let's Go!
              </button>
            </div>
          </div>
        )
      }
    </div>
  )
}