import React from 'react'

function App() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🏥 ระบบจัดการคลินิก</h1>

      <div className="flex gap-4 mb-6">
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg">เพิ่มคนไข้</button>
        <button className="px-4 py-2 bg-green-500 text-white rounded-lg">ดูนัดหมาย</button>
      </div>

      <p className="text-gray-600">นี่คือระบบตัวอย่างสำหรับคลินิกที่คุณสามารถพัฒนาต่อได้</p>
    </div>
  )
}

export default App
